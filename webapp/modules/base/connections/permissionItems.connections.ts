import { Database } from "bti_framework/utils/Database"

export class class_base_PermissionItems_Connections {

    async getTree(IdUserGroup: number) {
        let { data } = await axios.get<Database.PermissionItems>(`/Base/PermissionItems/Tree/IdUserGroup=${IdUserGroup}`)
        return data
    }

    async updateTree(IdUserGroup: number, selectedPermissions: CustomPermissionItems[]) {
        let { data } = await axios.put(`/Base/PermissionItems/Tree/IdUserGroup=${IdUserGroup}`, selectedPermissions)
        return data
    }

    async getPermissionPages() {
        let { data } = await axios.get<Database.PermissionItems[]>("/Base/PermissionItems/self")
        return data
    }

}

export const base_PermissionItems_Connections = new class_base_PermissionItems_Connections()

export interface CustomPermissionItems extends Database.PermissionItems {
    selected: boolean
    node: CustomPermissionItems[]
}