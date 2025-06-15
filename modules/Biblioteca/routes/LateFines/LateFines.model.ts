import { BaseModel, MaybeArray } from "root/Utils/Base"
import { Database } from "root/Utils/Database"

export class class_Biblioteca_LateFines_model extends BaseModel {

    private readonly BaseQuery = this.KnexConnection.select("*").from<Database.LateFines>("LateFines").orderBy("IdLateFine")

    getAllActive() {
        return this.BaseQuery.clone()
    }

    getUnique(IdLateFine: number) {
        return this.BaseQuery.clone().where("IdLateFine", IdLateFine).first()
    }

    getAllUnpaid() {
        return this.BaseQuery.clone().whereNull("PaidDate")
    }

    getAllUnpaidFromSubscription(IdSubscription: number) {
        return this.KnexConnection
            .select<Database.LateFines[]>("LF.*")
            .from<Database.LateFines>("LateFines AS LF")
            .join<Database.BookBorrows>("BookBorrows AS BB", "BB.IdBookBorrow", "LF.IdBookBorrow")
            .where("BB.IdSubscription", IdSubscription)
            .whereNull("LF.PaidDate")
    }

    create(records: MaybeArray<Partial<Database.LateFines>>) {
        return this.KnexConnection.insert(records).into("LateFines")
    }

    update(IdLateFine: number, record: Partial<Database.LateFines>) {
        return this.KnexConnection.update(record).from("LateFines").where("IdLateFine", IdLateFine)
    }

    delete(IdLateFine: number) {
        return this.KnexConnection.from("LateFines").del().where("IdLateFine", IdLateFine)
    }
}

export const Biblioteca_LateFines_model = new class_Biblioteca_LateFines_model()