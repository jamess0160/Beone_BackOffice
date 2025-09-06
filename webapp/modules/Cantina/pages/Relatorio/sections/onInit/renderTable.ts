import { BaseSection } from "bti_framework/utils/base/BaseSection";
import RelatorioController from "../../config.controller";
import { controlsController } from "bti_framework/Frame/controls/controlsController";
import { utils } from "bti_framework/utils/Utils/Utils";
import DynamicPage from "sap/f/DynamicPage";
import Event from "sap/ui/base/Event";
import { $TableRowSelectionChangeEventParameters } from "sap/ui/table/Table";
import { Database } from "bti_framework/utils/Database";

export class RenderTable extends BaseSection<RelatorioController> {
    public async run() {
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

        table.getTable().attachRowSelectionChange(this.onSelectionChange.bind(this))

        this.instance.getById<DynamicPage>("page").setContent(table.component)
    }

    private onSelectionChange(event: Event<$TableRowSelectionChangeEventParameters>) {
        let context = event.getParameter("rowContext")

        let data = context?.getObject() as Database.SalesAppointments

        console.log(data)

        this.instance.selectedRow = data
    }
}