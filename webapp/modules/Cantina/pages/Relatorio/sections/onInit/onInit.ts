import { BaseSection } from "bti_framework/utils/base/BaseSection";
import RelatorioEmprestimosController from "../../config.controller";
import JSONModel from "sap/ui/model/json/JSONModel";
import { RenderTable } from "./renderTable";

export class OnInit extends BaseSection<RelatorioEmprestimosController> {

    private readonly RenderTable = new RenderTable(this.instance)

    public run() {
        this.createModels()
        this.RenderTable.run()
    }

    private createModels() {
        this.instance.setModel(new JSONModel({}), "page")
        this.instance.setModel(new JSONModel({}), "form")
        this.instance.setModel(new JSONModel([]), "table")
    }
}