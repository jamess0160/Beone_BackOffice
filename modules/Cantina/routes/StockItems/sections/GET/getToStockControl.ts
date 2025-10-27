import { Database } from "root/Utils/Database";
import { Cantina_StockItems_model } from "../../StockItems.model";

export class GetToStockControl {
    public async run(): Promise<StockItems[]> {
        let data = await Cantina_StockItems_model.getValids().joinActives({
            StockConsumptions: { selfPath: "IdStockItem", type: "multi" }
        })

        return data.map(({ StockConsumptions, ...item }) => {
            return {
                ...item,
                ConsumedQuantity: StockConsumptions.reduce((old, item) => old + item.Quantity, 0)
            }
        })
    }
}

interface StockItems extends Database.StockItems {
    ConsumedQuantity: number
}