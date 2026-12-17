import { APIError } from "root/Utils/Logs"
import { Base_User_model } from "../../Users.model"
import { Base_Permissions_model } from "../../../Permissions/Permissions.model"

export class GetSelf {
    public async run(user_id: number) {
        let user = await this.getUser(user_id)

        if (!user) throw new APIError({ msg: "Usuário não encontrado!", status: 406 })

        let groups = user.UsersXUserGroups.map((item) => item.UserGroups).flat()
        let permissions = await this.getPermissions(groups.map((item) => item.IdUserGroup))

        return Object.assign(user, {
            UserGroupNames: groups,
            UserInGroups: undefined,
            permissions
        })
    }

    private getUser(user_id: number) {
        return Base_User_model.getUnique(user_id).joinActives({
            UsersXUserGroups: {
                selfPath: "IdUser",
                append(knex) {
                    return knex.joinActives({
                        UserGroups: { selfPath: "IdUserGroup" }
                    })
                },
            },
        })
    }

    private getPermissions(IdsUserGroups: number[]) {
        return Base_Permissions_model.getByGroups(IdsUserGroups)
    }
}