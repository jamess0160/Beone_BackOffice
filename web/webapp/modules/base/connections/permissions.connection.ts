import { Database } from "bti_framework/utils/Database"

class Connection {

    async getGroupPermissions(IdUserGroup: number) {
        let { data } = await axios.get<Database.Permissions[]>(`/Base/Permissions/IdUserGroup=${IdUserGroup}`)
        return data
    }

    async postPermissions(IdUserGroup: number, SelectedKeys: string[]) {
        let { data } = await axios.post(`/Base/Permissions/IdUserGroup=${IdUserGroup}`, { SelectedKeys })
        return data
    }
}

export const Base_Permissions_Connections = new Connection()
