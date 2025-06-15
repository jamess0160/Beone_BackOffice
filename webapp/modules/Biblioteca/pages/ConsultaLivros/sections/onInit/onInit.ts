import { BaseSection } from "bti_framework/utils/base/BaseSection"
import ConsultaLivrosController from "../../config.controller"
import JSONModel from "sap/ui/model/json/JSONModel"
import { RenderTable } from "./renderTable"

export class OnInit extends BaseSection<ConsultaLivrosController> {

    private readonly RenderTable = new RenderTable(this.instance)

    public run() {
        this.createModels()
        this.RenderTable.run()
        this.instance.SearchBook.run()
    }

    private createModels() {
        this.instance.setModel(new JSONModel(), "table")
        this.instance.setModel(new JSONModel(), "form")
    }
}