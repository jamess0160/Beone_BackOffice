import { Database } from "bti_framework/utils/Database";

class Connection {

    public async login(login: string, password: string) {
        let { data } = await axios.get<{ token: string }>(`/Base/users/login=${login}/password=${md5(password)}`)
        return data
    }

    public async getSelf() {
        let { data } = await axios.get<UserSelf>("/Base/users/getSelf")
        return data
    }

    public updatePassword(newPassword: string) {
        return axios.put(`/Base/Users/updatePassword/newPassword=${newPassword}`)
    }
}

export const Base_Users_Connections = new Connection()

export interface UserSelf extends Database.Users {
    UserGroups: Database.UserGroups[],
    permissions: Database.Permissions[]
}