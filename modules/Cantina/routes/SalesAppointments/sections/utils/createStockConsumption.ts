import { CantinaTypes } from "root/modules/Cantina/types"
import { KnexConnectionType } from "root/Utils/Connections/Knex/KnexConnection"
import { class_Cantina_StockConsumptions_model } from "../../../StockConsumptions/StockConsumptions.model"

export class CreateStockConsumption {

    private readonly Cantina_StockConsumptions_model: class_Cantina_StockConsumptions_model

    constructor(tx: KnexConnectionType) {
        this.Cantina_StockConsumptions_model = new class_Cantina_StockConsumptions_model(tx)
    }

    public async run(StockItems: CantinaTypes.StockItems[], IdSalesAppointment: number) {
        for await (let item of StockItems) {
            await this.Cantina_StockConsumptions_model.create({
                IdSalesAppointment: IdSalesAppointment,
                IdStockItem: item.IdStockItem,
                Quantity: item.Quantity,
                SaleValue: item.Price,
            })
        }
    }
}