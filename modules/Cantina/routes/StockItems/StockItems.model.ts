import moment from "moment"
import { BaseModel, MaybeArray } from "root/Utils/Base"
import { Database } from "root/Utils/Database"

export class class_Cantina_StockItems_model extends BaseModel {

    private readonly BaseQuery = this.KnexConnection.select("*").from<Database.StockItems>("StockItems").orderBy("Description")

    getAll() {
        return this.BaseQuery.clone().where("ExpirationDate", ">=", moment().startOf("month").subtract(1, "month").format("YYYY-MM-DD")).orWhereNull("ExpirationDate")
    }

    getValids() {
        return this.BaseQuery.clone().where("ExpirationDate", ">=", moment().format("YYYY-MM-DD")).orWhereNull("ExpirationDate")
    }

    getUnique(IdStockItem: number) {
        return this.BaseQuery.clone().where("IdStockItem", IdStockItem).first()
    }

    create(records: MaybeArray<Partial<Database.StockItems>>) {
        return this.KnexConnection.insert(records).into("StockItems")
    }

    update(IdStockItem: number, record: Partial<Database.StockItems>) {
        record.UpdatedDate = new Date()
        return this.KnexConnection.update(record).from("StockItems").where("IdStockItem", IdStockItem)
    }

    delete(IdStockItem: number) {
        return this.KnexConnection.delete().from("StockItems").where("IdStockItem", IdStockItem)
    }
}

export const Cantina_StockItems_model = new class_Cantina_StockItems_model()