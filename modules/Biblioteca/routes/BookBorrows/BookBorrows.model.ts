import { BaseModel, MaybeArray } from "root/Utils/Base"
import { Database } from "root/Utils/Database"

export class class_Biblioteca_BookBorrows_model extends BaseModel {

    private readonly BaseQuery = this.KnexConnection.select("*").from<Database.BookBorrows>("BookBorrows").where("Active", 1).orderBy("IdBookBorrow")

    getAllActive() {
        return this.BaseQuery.clone()
    }

    getUnique(IdBookBorrow: number) {
        return this.BaseQuery.clone().where("IdBookBorrow", IdBookBorrow).first()
    }

    create(records: MaybeArray<Partial<Database.BookBorrows>>) {
        return this.KnexConnection.insert(records).into("BookBorrows")
    }

    update(IdBookBorrow: number, record: Partial<Database.BookBorrows>) {
        return this.KnexConnection.update(record).from("BookBorrows").where("IdBookBorrow", IdBookBorrow)
    }

    delete(IdBookBorrow: number) {
        return this.KnexConnection.update({ Active: 0 }).from("BookBorrows").where("IdBookBorrow", IdBookBorrow)
    }
}

export const Biblioteca_BookBorrows_model = new class_Biblioteca_BookBorrows_model()