import { KnexConnection } from "root/Utils/Connections/Knex/KnexConnection"
import { class_Base_User_model } from "../../Users.model"
import { class_Base_UsersXUserGroups_model } from "root/modules/Base/routes/UsersXUserGroups/UsersXUserGroups.model"
import { Database } from "root/Utils/Database"
import { APIError } from "root/Utils/Logs"
import { Md5 } from "ts-md5"

export class Create {
    public async run(body: CreateUser) {
        return KnexConnection.transaction(async (tx) => {
            const Base_User_model_tx = new class_Base_User_model(tx)
            const Base_UsersXUserGroups_model_tx = new class_Base_UsersXUserGroups_model(tx)

            let UserGroups = body.UserGroups

            let checkLogin = await Base_User_model_tx.getByLogin(body.Login)

            if (checkLogin) {
                throw new APIError({
                    msg: "Esse login já está sendo usado!",
                    status: 406,
                })
            }

            let [{ IdUser }] = await Base_User_model_tx.create({
                Name: body.Name,
                Login: body.Login,
                Password: Md5.hashStr("123456"),
                Cellphone: body.Cellphone,
            }).returning("IdUser")

            if (UserGroups) {
                await Base_UsersXUserGroups_model_tx.create(UserGroups.map((item) => {
                    return {
                        IdUser: IdUser,
                        IdUserGroup: parseInt(item),
                    }
                }))
            }

            return { msg: "Sucesso!" }
        })
    }
}

export interface CreateUser extends Database.Users {
    UserGroups?: string[]
}