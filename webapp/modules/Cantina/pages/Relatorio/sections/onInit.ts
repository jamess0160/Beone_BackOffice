import { BaseSection } from "bti_framework/utils/base/BaseSection";
import RelatorioEmprestimosController from "../config.controller";
import { utils } from "bti_framework/utils/Utils/Utils";
import JSONModel from "sap/ui/model/json/JSONModel";
import { controlsController } from "bti_framework/Frame/controls/controlsController";
import DynamicPage from "sap/f/DynamicPage";

export class OnInit extends BaseSection<RelatorioEmprestimosController> {
    public run() {
        this.createModels()
        this.renderTable()
    }

    private createModels() {
        this.instance.setModel(new JSONModel({}), "form")
        this.instance.setModel(new JSONModel([]), "table")
    }

    private async renderTable() {
        let table = await controlsController.renderTable({
            config: {
                id: "relatorio_emprestimos",
                title: "Apontamentos",
            },
            columns: [
                { label: "ID", path: "IdSalesAppointment" },
                { label: "Cliente", path: "ClientName" },
                { label: "Valor cobrado", path: "AmountCharged", formatter: utils.Formatters.priceFormatter },
                { label: "Itens adicionais", path: "AdicionalItems" },
                { label: "Forma de pagamento", path: "PaymentMethod" },
                { label: "Observação", path: "Observation" },
                { label: "Data", path: "CreatedDate", formatter: utils.Formatters.dateTimeFormatter },
            ],
            data: this.instance.getModel("table"),
        })

        this.instance.getById<DynamicPage>("page").setContent(table.component)
    }
}