import { UserRegister } from "../../Users.controller"
import { Base_User_model } from "../../Users.model"

export class GetToRegister {
    public async run() {
        let users = await Base_User_model.getAllActive().joinActives({
            UsersXUserGroups: { selfPath: "IdUser" }
        })

        return users.map<UserRegister>((item) => {
            let groups = item.UsersXUserGroups.map((item) => item.IdUserGroup)

            return {
                ...item,
                UserGroups: groups,
                UserInGroups: undefined
            }
        })
    }
}