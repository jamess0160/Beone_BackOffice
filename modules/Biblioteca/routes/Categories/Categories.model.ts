import { BaseModel, MaybeArray } from "root/Utils/Base"
import { Database } from "root/Utils/Database"

export class class_Biblioteca_Categories_model extends BaseModel {

    private readonly BaseQuery = this.KnexConnection.select("*").from<Database.Categories>("Categories").where("Active", 1).orderBy("IdCategory")

    getAllActive() {
        return this.BaseQuery.clone()
    }

    getUnique(IdCategory: number) {
        return this.BaseQuery.clone().where("IdCategory", IdCategory).first()
    }

    create(records: MaybeArray<Partial<Database.Categories>>) {
        return this.KnexConnection.insert(records).into("Categories")
    }

    update(IdCategory: number, record: Partial<Database.Categories>) {
        return this.KnexConnection.update(record).from("Categories").where("IdCategory", IdCategory)
    }

    delete(IdCategory: number) {
        return this.KnexConnection.update({ Active: 0 }).from("Categories").where("IdCategory", IdCategory)
    }
}

export const Biblioteca_Categories_model = new class_Biblioteca_Categories_model()