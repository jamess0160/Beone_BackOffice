import { BaseSection } from "bti_framework/utils/base/BaseSection";
import ApontamentoController from "../config.controller";
import JSONModel from "sap/ui/model/json/JSONModel";
import { utils } from "bti_framework/utils/Utils/Utils";
import { Cantina_StockItems_Connection } from "bti_framework/modules/Cantina/connections/StockItems.connection";
import { StockItemsFormManager } from "bti_framework/modules/Cantina/utils/stockItemsForm/formManager";
import SimpleForm from "sap/ui/layout/form/SimpleForm";
import { GetUserPermission } from "bti_framework/modules/base/utils/getUserPermission";

export class OnInit extends BaseSection<ApontamentoController> {

    private readonly GetUserPermission = new GetUserPermission(this.instance)

    public async run() {
        this.loadModels()
        await this.loadCombos()
        await this.loadPermissions()

        this.instance.StockItemsFormManager = new StockItemsFormManager(
            this.instance.getById<SimpleForm>("form"),
            this.instance.getModel("form"),
            this.instance.getModel("combos").getProperty("/stockItems")
        )
    }

    private loadModels() {
        this.instance.setModel(new JSONModel(structuredClone(this.instance.defaultForm)), "form")
        this.instance.setModel(new JSONModel({}), "combos")
        this.instance.setModel(new JSONModel({}), "permissions")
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

    private async loadPermissions() {
        try {
            this.instance.getModel("permissions").setData(await utils.resolvePromiseObj({
                dateInput: this.GetUserPermission.run("cantina_apontamento_dateInput")
            }))
        } catch (error) {
            utils.HandleError.run(error, "Ocorreu um erro ao carregar as permissões!")
        }
    }
}