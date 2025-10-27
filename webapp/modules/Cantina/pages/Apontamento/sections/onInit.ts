import { BaseSection } from "bti_framework/utils/base/BaseSection";
import ApontamentoController from "../config.controller";
import JSONModel from "sap/ui/model/json/JSONModel";
import { utils } from "bti_framework/utils/Utils/Utils";
import { Cantina_StockItems_Connection } from "bti_framework/modules/Cantina/connections/StockItems.connection";
import { StockItemsFormManager } from "bti_framework/modules/Cantina/utils/stockItemsForm/formManager";
import SimpleForm from "sap/ui/layout/form/SimpleForm";

export class OnInit extends BaseSection<ApontamentoController> {
    public async run() {
        this.loadModels()
        await this.loadCombos()

        this.instance.StockItemsFormManager = new StockItemsFormManager(
            this.instance.getById<SimpleForm>("form"),
            this.instance.getModel("form"),
            this.instance.getModel("combos").getProperty("/stockItems")
        )
    }

    private loadModels() {
        this.instance.setModel(new JSONModel(structuredClone(this.instance.defaultForm)), "form")
        this.instance.setModel(new JSONModel({}), "combos")
    }

    private async loadCombos() {
        try {
            this.instance.getModel("combos").setData(await utils.resolvePromiseObj({
                stockItems: Cantina_StockItems_Connection.getToStockControl()
            }))
        } catch (error) {
            utils.HandleError.run(error, "Ocorreu um erro ao carregar os combos!")
        }
    }
}