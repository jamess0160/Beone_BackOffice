import { BaseModel, MaybeArray } from "root/Utils/Base"
import { Database } from "root/Utils/Database"

export class class_Base_User_model extends BaseModel {

    private readonly baseQuery = this.KnexConnection.select("*").from<Database.Users>("Users").orderBy("IdUser")

    getByLoginAndPassword(login: string, password: string) {
        return this.baseQuery.clone().where("Login", login).where("Password", password).first()
    }

    getAllActive() {
        return this.baseQuery.clone()
    }

    getUnique(IdUser: number) {
        return this.baseQuery.clone().where("IdUser", IdUser).first()
    }

    getByLogin(login: string) {
        return this.baseQuery.clone().where("Login", login).first()
    }

    create(records: MaybeArray<Partial<Database.Users>>) {
        return this.KnexConnection.insert(records).into<Database.Users>("Users")
    }

    update(IdUser: number, record: Partial<Database.Users>) {
        record.UpdatedDate = new Date()
        return this.KnexConnection.update(record).from("Users").where("IdUser", IdUser)
    }

    delete(IdUser: number) {
        return this.KnexConnection.from("Users").delete().where("IdUser", IdUser)
    }
}

export const Base_User_model = new class_Base_User_model()