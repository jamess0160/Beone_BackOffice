import { BaseModel, MaybeArray } from "root/Utils/Base"
import { Database } from "root/Utils/Database"

export class class_Base_Permissions_model extends BaseModel {

    private readonly baseQuery = this.KnexConnection.select("*").from<Database.Permissions>("Permissions").orderBy("IdPermission")

    getByGroups(IdsUserGroups: number[]) {
        return this.baseQuery.clone().whereIn("IdUserGroup", IdsUserGroups)
    }

    create(records: MaybeArray<Partial<Database.Permissions>>) {
        return this.KnexConnection.insert(records).into("Permissions")
    }

    delete(IdPermission: number) {
        return this.KnexConnection.delete().from("Permissions").where("IdPermission", IdPermission)
    }

    deletaAllFromGroup(IdUserGroup: number) {
        return this.KnexConnection.delete().from<Database.Permissions>("Permissions").where("IdUserGroup", IdUserGroup)
    }
}

export const Base_Permissions_model = new class_Base_Permissions_model()