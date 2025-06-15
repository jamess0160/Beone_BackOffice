import { BaseModel, MaybeArray } from "root/Utils/Base"
import { Database } from "root/Utils/Database"

export class class_Biblioteca_BookReserves_model extends BaseModel {

    private readonly BaseQuery = this.KnexConnection.select("*").from<Database.BookReserves>("BookReserves").orderBy("IdBookReserve", "asc")

    getAllActive() {
        return this.BaseQuery.clone()
    }

    getUnique(IdBookReserve: number) {
        return this.BaseQuery.clone().where("IdBookReserve", IdBookReserve).first()
    }

    getActivesFromBook(IdBook: number) {
        return this.BaseQuery.clone().where("IdBook", IdBook).where("Finished", false)
    }

    getLastFromBooks(IdsBooks: number[]) {
        return this.BaseQuery.clone().whereIn("IdBookReserve", this.KnexConnection
            .from<Database.BookReserves>("BookReserves")
            .max("IdBookReserve")
            .whereIn("IdBook", IdsBooks)
            .groupBy("IdBook")
        )
    }

    create(records: MaybeArray<Partial<Database.BookReserves>>) {
        return this.KnexConnection.insert(records).into("BookReserves")
    }

    update(IdBookReserve: number, record: Partial<Database.BookReserves>) {
        return this.KnexConnection.from<Database.BookReserves>("BookReserves").update(record).where("IdBookReserve", IdBookReserve)
    }

    finishAllFromBookAndSubscription(IdBook: number, IdSubscription: number) {
        return this.KnexConnection.from<Database.BookReserves>("BookReserves").update({ Finished: true }).where("IdBook", IdBook).where("IdSubscription", IdSubscription)
    }

    delete(IdBookReserve: number) {
        return this.KnexConnection.update({ Active: 0 }).from("BookReserves").where("IdBookReserve", IdBookReserve)
    }
}

export const Biblioteca_BookReserves_model = new class_Biblioteca_BookReserves_model()