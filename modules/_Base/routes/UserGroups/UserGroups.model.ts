import { BaseModel, MaybeArray } from "root/Utils/Base"
import { Database } from "root/Utils/Database"

export class class_Base_UserGroups_model extends BaseModel {

    private readonly baseQuery = this.KnexConnection.from<Database.UserGroups>("UserGroups").orderBy("IdUserGroup")

    getAllActive() {
        return this.baseQuery.clone()
    }

    create(records: MaybeArray<Partial<Database.UserGroups>>) {
        return this.KnexConnection.insert(records).into("UserGroups")
    }

    update(IdUserGroup: number, record: Partial<Database.UserGroups>) {
        record.UpdatedDate = new Date()
        return this.KnexConnection.update(record).from("UserGroups").where("IdUserGroup", IdUserGroup)
    }

    delete(IdUserGroup: number) {
        return this.KnexConnection.delete("UserGroups").where("IdUserGroup", IdUserGroup)
    }
}

export const Base_UserGroups_model = new class_Base_UserGroups_model()