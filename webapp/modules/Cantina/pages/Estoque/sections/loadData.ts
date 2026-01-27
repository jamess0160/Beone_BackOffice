import { BaseSection } from "bti_framework/utils/base/BaseSection";
import EstoqueController from "../config.controller";
import { Cantina_StockItems_Connection } from "bti_framework/modules/Cantina/connections/StockItems.connection";

export class LoadData extends BaseSection<EstoqueController> {

    public async run() {
        let data = await Cantina_StockItems_Connection.getToStockControl()

        this.instance.getModel("table").setData(data)
    }
}