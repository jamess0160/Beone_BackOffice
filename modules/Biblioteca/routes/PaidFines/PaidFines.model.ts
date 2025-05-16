import { BaseModel, MaybeArray } from "root/Utils/Base"
import { Database } from "root/Utils/Database"

export class class_Biblioteca_PaidFines_model extends BaseModel {

    private readonly BaseQuery = this.KnexConnection.select("*").from<Database.PaidFines>("PaidFines").where("Active", 1).orderBy("IdPaidFine")

    getAllActive() {
        return this.BaseQuery.clone()
    }

    getUnique(IdPaidFine: number) {
        return this.BaseQuery.clone().where("IdPaidFine", IdPaidFine).first()
    }

    getAllUnpaid() {
        return this.BaseQuery.clone().whereNull("PaidDate")
    }

    create(records: MaybeArray<Partial<Database.PaidFines>>) {
        return this.KnexConnection.insert(records).into("PaidFines")
    }

    update(IdPaidFine: number, record: Partial<Database.PaidFines>) {
        return this.KnexConnection.update(record).from("PaidFines").where("IdPaidFine", IdPaidFine)
    }

    delete(IdPaidFine: number) {
        return this.KnexConnection.update({ Active: 0 }).from("PaidFines").where("IdPaidFine", IdPaidFine)
    }
}

export const Biblioteca_PaidFines_model = new class_Biblioteca_PaidFines_model()