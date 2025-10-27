import { BaseModel, MaybeArray } from "root/Utils/Base"
import { Database } from "root/Utils/Database"

export class class_Cantina_StockConsumptions_model extends BaseModel {

    create(records: MaybeArray<Partial<Database.StockConsumptions>>) {
        return this.KnexConnection.insert(records).into("StockConsumptions")
    }

    deleteAllFromSalesAppointment(IdSalesAppointment: number) {
        return this.KnexConnection.delete().from("StockConsumptions").where("IdSalesAppointment", IdSalesAppointment)
    }
}

export const Cantina_StockConsumptions_model = new class_Cantina_StockConsumptions_model()