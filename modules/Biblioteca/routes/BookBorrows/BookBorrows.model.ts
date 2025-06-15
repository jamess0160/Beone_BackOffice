import { BaseModel, MaybeArray } from "root/Utils/Base"
import { Database } from "root/Utils/Database"

export class class_Biblioteca_BookBorrows_model extends BaseModel {

    private readonly BaseQuery = this.KnexConnection.select("*").from<Database.BookBorrows>("BookBorrows").orderBy("IdBookBorrow")

    getAllActive() {
        return this.BaseQuery.clone()
    }

    getUnique(IdBookBorrow: number) {
        return this.BaseQuery.clone().where("IdBookBorrow", IdBookBorrow).first()
    }

    getLastFromBook(IdBook: number) {
        return this.BaseQuery.clone().where("IdBook", IdBook).clearOrder().orderBy("IdBookBorrow", "desc").first()
    }

    getLastFromBooks(IdsBooks: number[]) {
        return this.BaseQuery.clone().whereIn("IdBookBorrow", this.KnexConnection
            .from<Database.BookBorrows>("BookBorrows")
            .max("IdBookBorrow")
            .whereIn("IdBook", IdsBooks)
            .groupBy("IdBook")
        )
    }

    create(records: MaybeArray<Partial<Database.BookBorrows>>) {
        return this.KnexConnection.insert(records).into("BookBorrows")
    }

    update(IdBookBorrow: number, record: Partial<Database.BookBorrows>) {
        record.UpdatedDate = new Date()
        return this.KnexConnection.update(record).from("BookBorrows").where("IdBookBorrow", IdBookBorrow)
    }

    delete(IdBookBorrow: number) {
        return this.KnexConnection.from("BookBorrows").del().where("IdBookBorrow", IdBookBorrow)
    }
}

export const Biblioteca_BookBorrows_model = new class_Biblioteca_BookBorrows_model()