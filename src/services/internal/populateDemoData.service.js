import { APIError } from '@src/errors/api.error'
import ajv from '@src/libs/ajv'
import { serverDayjs } from '@src/libs/dayjs'
import { ServiceBase } from '@src/libs/serviceBase'
import { createBulkFakeTransaction } from 'scripts/seedDummyData/bankingTransactionSeeder'
import { createBulkFakeUsers } from 'scripts/seedDummyData/bulkUserSeeder'
import { createBulkCasinoTransaction } from 'scripts/seedDummyData/casinoSeeder'
import { seedBulkSBTransactions } from 'scripts/seedDummyData/sportsbookSeeder'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    count: { type: 'number', default: 100 },
    users: { enum: ['true', 'false'], default: 'true' },
    banking: { enum: ['true', 'false'], default: 'true' },
    lossing: { enum: ['true', 'false'], default: 'false' }
  }
})

export class PopulateDataService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const count = this.args.count
    try {
      if (this.args.users === 'true') await createBulkFakeUsers(count)
      if (this.args.banking === 'true') await createBulkFakeTransaction(count, { fromDate: serverDayjs().subtract(2, 'month').valueOf(), toDate: serverDayjs().subtract(1, 'month').valueOf() })
      await createBulkCasinoTransaction(count)
      await seedBulkSBTransactions(count)
      await createBulkFakeTransaction(7, { fromDate: serverDayjs().subtract(7, 'days').valueOf(), toDate: serverDayjs().endOf('day').valueOf() })
      if (this.args.lossing === 'true') await createBulkCasinoTransaction(5, true)
      // await Promise.all([createBulkFakeTransaction(count), createBulkCasinoTransaction(count), seedBulkSBTransactions(count)])
      this.context.sequelize.query('REFRESH MATERIALIZED VIEW CONCURRENTLY daily_statistical_summary;')
      return { messgae: 'data loaded sucessfully' }
    } catch (error) {
      throw new APIError(error)
    }
  }
}
