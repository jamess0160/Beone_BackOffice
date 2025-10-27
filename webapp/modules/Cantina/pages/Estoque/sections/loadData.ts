import { BaseSection } from "bti_framework/utils/base/BaseSection";
import EstoqueController from "../config.controller";
import { Cantina_StockItems_Connection } from "bti_framework/modules/Cantina/connections/StockItems.connection";
import { Database } from "bti_framework/utils/Database";
import { EstoqueTypes } from "./type";

export class LoadData extends BaseSection<EstoqueController> {

    public async run() {
        let data = await Cantina_StockItems_Connection.getToStockControl()

        this.instance.getModel("table").setData(data)

        this.updateTiles(data)
    }

    private updateTiles(data: Database.StockItems[]) {
        this.instance.getModel("tiles").setData(data.reduce<EstoqueTypes.TileData>((old, item) => {

            old.TotalQuantity += item.TotalQuantity
            old.TotalValue += item.UnitySalesValue * item.TotalQuantity
            old.TotalCost += item.UnityCost * item.TotalQuantity

            return old
        }, {
            TotalQuantity: 0,
            TotalValue: 0,
            TotalCost: 0,
        }))
    }
}