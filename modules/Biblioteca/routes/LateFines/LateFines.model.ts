import { BaseModel, MaybeArray } from "root/Utils/Base"
import { Database } from "root/Utils/Database"

export class class_Biblioteca_LateFines_model extends BaseModel {

    private readonly BaseQuery = this.KnexConnection.select("*").from<Database.LateFines>("LateFines").orderBy("IdPaidFine")

    getAllActive() {
        return this.BaseQuery.clone()
    }

    getUnique(IdPaidFine: number) {
        return this.BaseQuery.clone().where("IdPaidFine", IdPaidFine).first()
    }

    getAllUnpaid() {
        return this.BaseQuery.clone().whereNull("PaidDate")
    }

    create(records: MaybeArray<Partial<Database.LateFines>>) {
        return this.KnexConnection.insert(records).into("LateFines")
    }

    update(IdPaidFine: number, record: Partial<Database.LateFines>) {
        return this.KnexConnection.update(record).from("LateFines").where("IdPaidFine", IdPaidFine)
    }

    delete(IdPaidFine: number) {
        return this.KnexConnection.from("LateFines").del().where("IdPaidFine", IdPaidFine)
    }
}

export const Biblioteca_LateFines_model = new class_Biblioteca_LateFines_model()