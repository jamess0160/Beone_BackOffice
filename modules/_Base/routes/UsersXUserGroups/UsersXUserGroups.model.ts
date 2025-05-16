import { BaseModel, MaybeArray } from "root/Utils/Base"
import { Database } from "root/Utils/Database"

export class class_Base_UsersXUserGroups_model extends BaseModel {
    private readonly baseQuery = this.KnexConnection.select("*").from<Database.UsersXUserGroups>("UsersXUserGroups").where("Active", 1).orderBy("IdUserXUserGroup")

    getAllActive() {
        return this.baseQuery.clone()
    }

    getUnique(IdUserXUserGroup: number) {
        return this.baseQuery.clone().where("IdUserXUserGroup", IdUserXUserGroup).first()
    }

    create(records: MaybeArray<Partial<Database.UsersXUserGroups>>) {
        return this.KnexConnection.insert(records).into("UsersXUserGroups")
    }

    update(IdUserXUserGroup: number, record: Partial<Database.UsersXUserGroups>) {
        return this.KnexConnection.update(record).from("UsersXUserGroups").where("IdUserXUserGroup", IdUserXUserGroup)
    }

    delete(IdUserXUserGroup: number) {
        return this.KnexConnection.update({ Active: 0 }).from("UsersXUserGroups").where("IdUserXUserGroup", IdUserXUserGroup)
    }

    deleteFromUser(IdUser: number) {
        return this.KnexConnection.update({ Active: 0 }).from("UsersXUserGroups").where("IdUser", IdUser)
    }
}

export const Base_UsersXUserGroups_model = new class_Base_UsersXUserGroups_model()