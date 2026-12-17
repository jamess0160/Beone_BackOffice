import { Base_User_model } from "../../Users.model"

export class CheckLogin {
    public async run(Login: string) {
        let user = await Base_User_model.getByLogin(Login)

        return { exists: Boolean(user) }
    }
}