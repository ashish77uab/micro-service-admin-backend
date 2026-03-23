
import _ from 'lodash'
import path from 'path'
const { sequelize } = require('../../src/database')
const { Worker } = require('worker_threads')

sequelize.options.logging = false

export async function createBulkFakeTransaction (count, timePeriod) {
  const users = await sequelize.models.user.findAll({
    attributes: ['id'],
    include: {
      attributes: ['id'],
      model: sequelize.models.wallet
    }
  })

  try {
    const chunkedUsers = _.chunk(users, parseInt(users.length / 10))

    const promises = chunkedUsers.map(async users => {
      return new Promise(resolve => {
        const convertedUsers = users.map(user => {
          return user.dataValues
        })

        const worker = new Worker(path.resolve(__dirname, './bankingWorker.js'), { workerData: { convertedUsers, count, timePeriod } })

        worker.on('message', async (data) => {
          console.log('DONE BANKING WORKER', worker.threadId, data)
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
}

// createBulkFakeTransaction(7).then((users) => {
//   console.log('Bulk banking transaction created:', users)
// }).catch((error) => {
//   console.error('Error creating bulk transaction created:', error)
//   return
// })
