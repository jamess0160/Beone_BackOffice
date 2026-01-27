import { CantinaTypes } from "root/modules/Cantina/types"
import { KnexConnectionType } from "root/Utils/Connections/Knex/KnexConnection"
import { class_Cantina_StockConsumptions_model } from "../../../StockConsumptions/StockConsumptions.model"
import { class_Cantina_StockItems_model } from "../../../StockItems/StockItems.model"
import { APIError } from "root/Utils/Logs"

export class CreateStockConsumption {

    private readonly Cantina_StockConsumptions_model: class_Cantina_StockConsumptions_model
    private readonly Cantina_StockItems_model: class_Cantina_StockItems_model

    constructor(tx: KnexConnectionType) {
        this.Cantina_StockConsumptions_model = new class_Cantina_StockConsumptions_model(tx)
        this.Cantina_StockItems_model = new class_Cantina_StockItems_model(tx)
    }

    public async run(StockItems: CantinaTypes.StockItems[], IdSalesAppointment: number) {
        for await (let item of StockItems) {

            let { expire } = await this.validateStockItem(item)

            await this.Cantina_StockConsumptions_model.create({
                IdSalesAppointment: IdSalesAppointment,
                IdStockItem: item.IdStockItem,
                Quantity: item.Quantity,
                SaleValue: item.Price,
            })

            if (expire) {
                await this.Cantina_StockItems_model.update(item.IdStockItem, {
                    ExpirationDate: new Date(),
                })
            }
        }
    }

    private async validateStockItem(item: CantinaTypes.StockItems): Promise<{ expire: boolean }> {
        let stockItem = await this.Cantina_StockItems_model.getUnique(item.IdStockItem).joinActives({
            StockConsumptions: { selfPath: "IdStockItem", type: "multi" }
        })

        if (!stockItem) {
            throw new APIError({
                msg: `Item #${item.IdStockItem} não encontrado no estoque, atualize a página e tente novamente`,
                status: 406,
            })
        }

        let consumedQuantity = stockItem.StockConsumptions.reduce((old, item) => old + item.Quantity, 0)

        if (stockItem.TotalQuantity - consumedQuantity === 0) {
            throw new APIError({
                msg: `O item "${stockItem.Description}" não possui quantidade em estoque.`,
                status: 406,
            })
        }

        if (consumedQuantity + item.Quantity > stockItem.TotalQuantity) {
            throw new APIError({
                msg: `O item "${stockItem.Description}" não possui a quantidade requisitada em estoque.`,
                status: 406,
            })
        }

        return {
            expire: stockItem.TotalQuantity - (consumedQuantity + item.Quantity) === 0
        }
    }
}