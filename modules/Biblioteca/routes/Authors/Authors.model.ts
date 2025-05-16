import { BaseModel, MaybeArray } from "root/Utils/Base"
import { Database } from "root/Utils/Database"

export class class_Biblioteca_Authors_model extends BaseModel {

    private readonly BaseQuery = this.KnexConnection.select("*").from<Database.Authors>("Authors").where("Active", 1).orderBy("IdAuthor")

    getAllActive() {
        return this.BaseQuery.clone()
    }

    getUnique(IdAuthor: number) {
        return this.BaseQuery.clone().where("IdAuthor", IdAuthor).first()
    }

    create(records: MaybeArray<Partial<Database.Authors>>) {
        return this.KnexConnection.insert(records).into("Authors")
    }

    update(IdAuthor: number, record: Partial<Database.Authors>) {
        return this.KnexConnection.update(record).from("Authors").where("IdAuthor", IdAuthor)
    }

    delete(IdAuthor: number) {
        return this.KnexConnection.update({ Active: 0 }).from("Authors").where("IdAuthor", IdAuthor)
    }
}

export const Biblioteca_Authors_model = new class_Biblioteca_Authors_model()