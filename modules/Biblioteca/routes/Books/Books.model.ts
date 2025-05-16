import { BaseModel, MaybeArray } from "root/Utils/Base"
import { Database } from "root/Utils/Database"

export class class_Biblioteca_Books_model extends BaseModel {

    private readonly BaseQuery = this.KnexConnection.select("*").from<Database.Books>("Books").where("Active", 1).orderBy("IdBook")

    getAllActive() {
        return this.BaseQuery.clone()
    }

    getUnique(IdBook: number) {
        return this.BaseQuery.clone().where("IdBook", IdBook).first()
    }

    create(records: MaybeArray<Partial<Database.Books>>) {
        return this.KnexConnection.insert(records).into("Books")
    }

    update(IdBook: number, record: Partial<Database.Books>) {
        return this.KnexConnection.update(record).from("Books").where("IdBook", IdBook)
    }

    delete(IdBook: number) {
        return this.KnexConnection.update({ Active: 0 }).from("Books").where("IdBook", IdBook)
    }
}

export const Biblioteca_Books_model = new class_Biblioteca_Books_model()