import path from 'path'
const dayjs = require('dayjs')
const _ = require('lodash')
const { OUTCOME_SETTLEMENT_STATUS, BET_SLIP_TYPES, BET_SLIP_SETTLEMENT_STATUS, SPORTSBOOK_TRANSACTION_TYPE, SPORTSBOOK_TRANSACTION_STATUS } = require('../../src/utils/constants/sportbookManagement.constants')
const { Op, Transaction, where } = require('sequelize')
const { sequelize } = require('../../src/database')
const { Worker } = require('worker_threads')

sequelize.options.logging = false

async function seedStaticData () {
  const transaction = await sequelize.transaction()

  const sportModel = sequelize.models.sport
  const leagueModel = sequelize.models.league
  const marketModel = sequelize.models.market
  const locationModel = sequelize.models.location

  try {
    const sports = require('./sportsbookJsons/sports')
    const leagues = require('./sportsbookJsons/leagues')
    const markets = require('./sportsbookJsons/markets')
    const locations = require('./sportsbookJsons/locations')

    await sportModel.bulkCreate(sports, { ignoreDuplicates: true, returning: ['id', 'providerId'], transaction })
    await locationModel.bulkCreate(_.uniqBy(locations, 'providerId'), { ignoreDuplicates: true, returning: ['id', 'providerId'], transaction })

    const databaseSports = await sportModel.findAll({ transaction })
    const databaseLocations = await locationModel.findAll({ transaction })

    const visitedLeagues = new Set()
    const updatedLeagues = leagues.reduce((prev, league) => {
      const sport = databaseSports.find(sport => sport.providerId === league.sport.providerId)
      const location = databaseLocations.find(location => location.providerId === league.location.providerId)

      if (location && sport && !visitedLeagues.has(league.providerId)) {
        prev.push({
          name: league.name,
          sportId: sport.id,
          locationId: location.id,
          providerId: league.providerId
        })
        visitedLeagues.add(league.providerId)
      }
      return prev
    }, [])

    await leagueModel.bulkCreate(updatedLeagues, { updateOnDuplicate: ['name'], transaction })
    await marketModel.bulkCreate(_.uniqBy(markets, 'providerId'), { updateOnDuplicate: ['providerId', 'name'], transaction })
    await transaction.commit()
    return true
  } catch (error) {
    console.error('Error in seedStaticData:', error)
    await transaction.rollback()
  }
}

async function seedPreMatches () {
  const transaction = await sequelize.transaction()

  const eventModel = sequelize.models.event
  const sportModel = sequelize.models.sport
  const locationModel = sequelize.models.location
  const leagueModel = sequelize.models.league
  const marketModel = sequelize.models.market
  const participantModel = sequelize.models.participant
  const eventMarketModel = sequelize.models.eventMarket
  const eventParticipantModel = sequelize.models.eventParticipant
  const eventMarketOutcomeModel = sequelize.models.eventMarketOutcome

  try {
    const preMatches = require('./sportsbookJsons/pre_match_data')

    const updatedResult = await Promise.all(preMatches.map(async preMatch => {
      try {
        // Arrange data in required format
        preMatch.startData = dayjs().add(30, 'day')
        preMatch.league.sport = preMatch.sport
        preMatch.league.location = preMatch.location
        preMatch.eventParticipants = preMatch.participants.map(participant => {
          return {
            position: participant.position,
            participant: { name: participant.name, providerId: participant.providerId }
          }
        })
        // Inserting all event related data except markets and outcomes
        const [event] = await eventModel.bulkCreate([preMatch], {
          returning: ['id'],
          updateOnDuplicate: ['status', 'startDate'],
          include: [{
            returning: ['id'],
            model: leagueModel,
            updateOnDuplicate: ['name'],
            include: [{
              returning: ['id'],
              model: sportModel,
              updateOnDuplicate: ['name']
            }, {
              returning: ['id'],
              model: locationModel,
              updateOnDuplicate: ['name']
            }]
          }, {
            returning: ['id'],
            model: eventParticipantModel,
            updateOnDuplicate: ['position', 'name'],
            include: {
              returning: ['id'],
              model: participantModel,
              updateOnDuplicate: ['name']
            }
          }],
          transaction
        })

        // Fetching unique marketIds in the payload, and arrange them in a map for easy searching
        const { uniqueProviderMarketIds, eventMarketOutcomes } = preMatch.markets.reduce((prev, market) => {
          prev.uniqueProviderMarketIds.push(market.providerId)
          prev.eventMarketOutcomes[market.providerId] = market.outcomes || []
          return prev
        }, { uniqueProviderMarketIds: [], eventMarketOutcomes: {} })

        // Fetch all the unique markets at once, reducing findOne call for every market by (N - 1 | where, N = total number of markets in the payload)
        const databaseMarkets = await marketModel.findAll({
          attributes: ['id', 'providerId'],
          where: { providerId: { [Op.in]: uniqueProviderMarketIds } },
          include: {
            attributes: ['id'],
            model: eventMarketModel,
            where: { eventId: event.id },
            required: false
          },
          transaction
        })

        // NOTE: Iterate through all the database markets and insert outcomes.
        // NOTE: Because if a market does not exists in the database, skip the outcome insertion (Provider constraint).
        const { changedOutcomes, suspendedOutcomeIds } = await databaseMarkets.reduce(async (prev, databaseMarket) => {
          prev = await prev
          if (!databaseMarket.eventMarkets.length) {
            const eventMarket = await eventMarketModel.create({ eventId: event.id, marketId: databaseMarket.id }, { transaction })
            databaseMarket.eventMarkets = [eventMarket]
          }

          const eventMarket = databaseMarket.eventMarkets[0]
          const outcomes = eventMarketOutcomes[databaseMarket.providerId]

          outcomes.forEach(outcome => {
            if (outcome.name === '-1') prev.suspendedOutcomeIds.push(outcome.providerId)
            else {
              const priceAvailable = !!outcome.price && !isNaN(outcome.price)
              prev.changedOutcomes.push({
                name: outcome.name,
                eventMarketId: eventMarket.id,
                providerId: outcome.providerId,
                baseLine: outcome.baseLine || '',
                status: priceAvailable ? '1' : '0',
                price: priceAvailable ? outcome.price : 1
              })
            }
          })

          return prev
        }, { changedOutcomes: [], suspendedOutcomeIds: [] })
        if (changedOutcomes.length) await eventMarketOutcomeModel.bulkCreate(changedOutcomes, { returning: [], updateOnDuplicate: ['name', 'status', 'price', 'baseLine'], transaction })
        if (suspendedOutcomeIds.length) {
          await eventMarketOutcomeModel.update({
            status: '1',
            price: 1
          }, { where: { providerId: { [Op.in]: suspendedOutcomeIds } }, transaction })
        }

        // Go through all the bet results, update outcome accordingly and get all the winning outcome ids
        const { wonOutcomeProviderIds, eventMarketIds } = await preMatch.betResults.reduce(async (prev, betResult) => {
          const eventMarket = await eventMarketModel.findOne({
            attributes: ['id'],
            where: { eventId: event.id },
            include: [{
              attributes: [],
              model: marketModel,
              where: { providerId: betResult.marketId },
              required: true
            }, {
              attributes: ['id', 'settlement'],
              model: eventMarketOutcomeModel,
              as: 'outcomes',
              where: { providerId: betResult.providerId },
              required: true
            }],
            transaction
          })

          if (eventMarket) {
            prev.eventMarketIds.push(eventMarket.id)
            prev.wonOutcomeProviderIds.push(betResult.providerId)
            eventMarket.outcomes[0].settlement = ['C', '1'].includes(betResult.name) ? OUTCOME_SETTLEMENT_STATUS.REFUND : OUTCOME_SETTLEMENT_STATUS.WON
            await eventMarket.outcomes[0].save({ transaction })
          }

          return prev
        }, { wonOutcomeProviderIds: [], eventMarketIds: [] })

        // NOTE: Update all the outcomes to lost if outcomes not included in wonOutcomeProviderIds (Provider constraint)
        if (wonOutcomeProviderIds.length) {
          await eventMarketOutcomeModel.update({ settlement: OUTCOME_SETTLEMENT_STATUS.LOST }, {
            where: { eventMarketId: { [Op.in]: eventMarketIds }, providerId: { [Op.notIn]: wonOutcomeProviderIds } },
            transaction
          })
        }

        return event.fixtureId
      } catch (err) {
        console.log(err)
        throw err
      }
    }))
    await transaction.commit()
    return updatedResult
  } catch (error) {
    await transaction.rollback()
    throw Error(error)
  }
}

export async function seedBulkSBTransactions (count) {
  try {
    const users = await sequelize.models.user.findAll({
      attributes: ['id'],
      // where: { id: 6042 },
      include: {
        attributes: ['id'],
        model: sequelize.models.wallet
      }
    })

    let data = await sequelize.models.eventMarket.findAll({
      attributes: ['id'],
      include: [{
        attributes: ['providerId', 'id', 'price'],
        model: sequelize.models.eventMarketOutcome,
        as: 'outcomes'
      }, {
        attributes: ['fixtureId', 'id'],
        model: sequelize.models.event
      }]

    })

    if (!data.length) {
      await seedStaticData()
      await seedPreMatches()
      data = await sequelize.models.eventMarket.findAll({
        attributes: ['id'],
        include: [{
          attributes: ['providerId', 'id', 'price'],
          model: sequelize.models.eventMarketOutcome,
          as: 'outcomes'
        }, {
          attributes: ['fixtureId', 'id'],
          model: sequelize.models.event
        }]

      })
    }

    const betsData = data.flatMap((eventMarket) => {
      const eventMarketId = eventMarket.id
      const eventId = eventMarket.event.id
      const settlementStatus = OUTCOME_SETTLEMENT_STATUS.PENDING
      return eventMarket.outcomes.map((outcome) => {
        return {
          eventMarketId,
          eventId,
          settlementStatus,
          odds: outcome.price,
          eventMarketOutcomeId: outcome.id

        }
      })
    })

    try {
      const chunkedUsers = _.chunk(users, parseInt(users.length / 10))

      const promises = chunkedUsers.map(async users => {
        return new Promise(resolve => {
          const convertedUsers = users.map(user => {
            return user.dataValues
          })

          const worker = new Worker(path.resolve(__dirname, './sportsWorker.js'), { workerData: { convertedUsers, count, betsData } })

          worker.on('message', async (data) => {
            console.log('DONE SPORTS WORKER', worker.threadId, data)
          })

          worker.on('exit', async () => {
            resolve()
          })
        })
      })

      await Promise.all(promises)
    } catch (error) {
      console.log(error)
    }

    return true
  } catch (err) {
    console.log(err)
  }
}

// seedBulkSBTransactions(100).then((data) => console.log('created bulk betslips transactions data.', data))
//   .catch((error) => {
//     console.error('Error creating bulk betslips transactions data:', error)
//     return
//   })
