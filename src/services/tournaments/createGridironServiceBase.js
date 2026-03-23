import { Op } from 'sequelize'
import { STATUS, SCHEDULE_BLOCKS } from '@src/utils/constants/gridiron.constants'

const scheduleBlockTimeMap = {
  [SCHEDULE_BLOCKS.FULL]: ['00:00', '00:00'],
  [SCHEDULE_BLOCKS.EARLY]: ['13:00', '16:00'],
  [SCHEDULE_BLOCKS.LATE]: ['16:00', '20:00'],
  [SCHEDULE_BLOCKS.NIGHT]: ['21:00', '00:00']
}

function getTomorrowDateWithTime (timeStr) {
  const [hour, minute] = timeStr.split(':').map(Number)
  const date = new Date()
  date.setDate(date.getDate() + 1)
  date.setHours(hour, minute, 0, 0)
  return date
}

function getStartEndTimeFromBlock (block) {
  const [start, end] = scheduleBlockTimeMap[block] || []
  if (!start || !end) return addError('InvalidScheduleBlockError')
  const startDate = getTomorrowDateWithTime(start)
  const endDate = getTomorrowDateWithTime(end)
  if (end === '00:00') endDate.setDate(endDate.getDate() + 1)
  return { startDate, endDate }
}

export async function createGridironBase ({
  context,
  name,
  sizeId,
  sports,
  scheduleBlock = SCHEDULE_BLOCKS.FULL,
  isActive = true,
  status = STATUS.DRAFT,
  prizeDetails,
  addError
}) {
  const { game, gridiron, jackpot, jackpotPrize, gridironSize } = context.models
  const transaction = context.sequelizeTransaction

  const { startDate, endDate } = getStartEndTimeFromBlock(scheduleBlock)

  const selectedSportKeys = sports.map(s => (s?.value ?? s)).filter(Boolean)

  const games = await game.findAll({
    where: {
      dateTime: { [Op.between]: [startDate, endDate] },
      sportKey: { [Op.in]: selectedSportKeys }
    },
    attributes: ['dateTime'],
    order: [['dateTime', 'ASC']],
    transaction
  })

  if (!games.length) return addError?.('NoGamesOrEventsFoundError')

  const gridironStartDate = games[0].dateTime
  const gridironEndDate = new Date(games.at(-1).dateTime)
  gridironEndDate.setHours(gridironEndDate.getHours() + 2)

  const createdGridiron = await gridiron.create({
    name,
    sizeId,
    sports,
    scheduleBlock,
    isActive,
    status,
    gridironStartDate,
    gridironEndDate
  }, { transaction })

  const gridironSizeRecord = await gridironSize.findOne({
    where: { id: sizeId },
    transaction
  })

  if (!gridironSizeRecord) return addError?.('GridironSizeNotFoundError')

  const createdJackpot = await jackpot.create({
    gridironId: createdGridiron.id,
    gridironSize: gridironSizeRecord.dimensions,
    isActive: true,
    status: STATUS.ACTIVE
  }, { transaction })

  if (prizeDetails && typeof prizeDetails === 'object') {
    const now = new Date()
    const prizeRecords = Object.entries(prizeDetails).map(([key, value]) => ({
      jackpotId: createdJackpot.id,
      numberOfCorrectPicks: key,
      perEntryContribution: value.perEntryContribution,
      currentJackpotAmount: value.currentPrize,
      resetPrizeAmount: value.currentPrize,
      isActive: true,
      createdAt: now,
      updatedAt: now
    }))
    await jackpotPrize.bulkCreate(prizeRecords, { transaction })
  }

  return { createdGridiron, createdJackpot }
}
