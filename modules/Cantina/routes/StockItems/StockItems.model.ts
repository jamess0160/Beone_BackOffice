import { BaseModel, MaybeArray } from "root/Utils/Base"
import { Database } from "root/Utils/Database"

export class class_Cantina_StockItems_model extends BaseModel {

    private readonly BaseQuery = this.KnexConnection.select("*").from<Database.StockItems>("StockItems").orderBy("Description")

    getValids() {
        return this.BaseQuery.clone().where("ExpirationDate", ">=", new Date()).orWhereNull("ExpirationDate")
    }

    getUnique(IdStockItem: number) {
        return this.BaseQuery.clone().where("IdStockItem", IdStockItem).first()
    }

    create(records: MaybeArray<Partial<Database.StockItems>>) {
        return this.KnexConnection.insert(records).into("StockItems")
    }

    update(IdStockItem: number, record: Partial<Database.StockItems>) {
        return this.KnexConnection.update(record).from("StockItems").where("IdStockItem", IdStockItem)
    }

    delete(IdStockItem: number) {
        return this.KnexConnection.update({ Active: 0 }).from("StockItems").where("IdStockItem", IdStockItem)
    }
}

export const Cantina_StockItems_model = new class_Cantina_StockItems_model()