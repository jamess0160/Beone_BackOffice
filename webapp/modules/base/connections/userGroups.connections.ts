import { Database } from "bti_framework/utils/Database"

export class class_base_UserGroups_Connections {

    async getAllActive(){
        let {data} =  await axios.get<Database.UserGroups>("/Base/userGroups/all/active/register")
        return data
    }

}

export const base_UserGroups_Connections = new class_base_UserGroups_Connections()