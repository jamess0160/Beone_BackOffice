import { Database } from "bti_framework/utils/Database";

class Connection {

    public async getAllPending() {
        let { data } = await axios.get<Database.PasswordRecoverys[]>("/Base/PasswordRecoverys")
        return data
    }

    public create(login: string) {
        return axios.post(`/Base/PasswordRecoverys/login=${login}`)
    }

    public updateStatus(IdPasswordRecovery: number, status: boolean) {
        return axios.put<Database.PasswordRecoverys[]>(`/Base/PasswordRecoverys/IdPasswordRecovery=${IdPasswordRecovery}/status=${status}`)
    }
}

export const Base_PasswordRecovery_Connections = new Connection()