import { BaseSection } from "bti_framework/utils/base/BaseSection";
import RelatorioReservasController from "../../config.controller";
import { utils } from "bti_framework/utils/Utils/Utils";
import JSONModel from "sap/ui/model/json/JSONModel";
import { RenderTable } from "./renderTable";
import { Biblioteca_Subscriptions_Connections } from "bti_framework/modules/Biblioteca/connections/Subscriptions.connection";
import { Biblioteca_Books_Connections } from "bti_framework/modules/Biblioteca/connections/Books.connection";

export class OnInit extends BaseSection<RelatorioReservasController> {

    private readonly RenderTable = new RenderTable(this.instance)

    public run() {
        this.createModels()
        this.loadCombos()
        this.RenderTable.run()
    }

    private createModels() {
        this.instance.setModel(new JSONModel({}), "form")
        this.instance.setModel(new JSONModel({}), "combos")
        this.instance.setModel(new JSONModel([]), "table")
    }

    private async loadCombos() {
        try {
            this.instance.getModel("combos").setData(await utils.resolvePromiseObj({
                Subscriptions: Biblioteca_Subscriptions_Connections.getAllActive(),
                Books: Biblioteca_Books_Connections.getAllActive()
            }))
        } catch (error) {
            utils.HandleError.run(error, "Ocorreu um erro ao carregar os combos!")
        }
    }
}