import { BaseModel, MaybeArray } from "root/Utils/Base"
import { Database } from "root/Utils/Database"

export class class_Base_UserGroupTypes_model extends BaseModel {

    private readonly baseQuery = this.KnexConnection.select("*").from<Database.UserGroupTypes>("UserGroupTypes").where("Active", 1).orderBy("IdUserGroupType")

    getAllActive() {
        return this.baseQuery.clone()
    }

    create(records: MaybeArray<Partial<Database.UserGroupTypes>>) {
        return this.KnexConnection.insert(records).into("UserGroupTypes")
    }
}

export const Base_UserGroupTypes_model = new class_Base_UserGroupTypes_model()