import { KnexConnection } from "root/Utils/Connections/Knex/KnexConnection"
import { class_Base_User_model } from "../../Users.model"
import { class_Base_UsersXUserGroups_model } from "root/modules/Base/routes/UsersXUserGroups/UsersXUserGroups.model"
import { Database } from "root/Utils/Database"
import { APIError } from "root/Utils/Logs"

export class Update {
    public async run(IdUser: number, body: UpdateUser) {
        return KnexConnection.transaction(async (tx) => {
            const Base_User_model_tx = new class_Base_User_model(tx)
            const Base_UsersXUserGroups_model_tx = new class_Base_UsersXUserGroups_model(tx)

            let UserGroups = body.UserGroups

            let checkLogin = await Base_User_model_tx.getByLogin(body.Login)

            if (checkLogin && checkLogin.IdUser !== IdUser) {
                throw new APIError({
                    msg: "Esse login já está sendo usado!",
                    status: 406,
                })
            }

            await Base_User_model_tx.update(IdUser, {
                Name: body.Name,
                Login: body.Login,
                Cellphone: body.Cellphone,
                CreatedDate: body.CreatedDate
            })

            if (UserGroups) {
                await Base_UsersXUserGroups_model_tx.deleteFromUser(IdUser)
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

interface UpdateUser extends Database.Users {
    UserGroups?: string[]
}