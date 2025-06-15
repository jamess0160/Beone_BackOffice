import knex from 'knex'
import { Utils } from 'root/Utils/Utils/Utils'
import { JoinActives } from './JoinActives'

Utils.configEnv()

knex.QueryBuilder.extend("joinActives", async function (params: any) {
    let data = await this as any
    return new JoinActives(this.client).run(data, params)
})

export const appKnex = knex