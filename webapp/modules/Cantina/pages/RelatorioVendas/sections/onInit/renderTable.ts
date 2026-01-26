import { BaseSection } from "bti_framework/utils/base/BaseSection";
import RelatorioController from "../../config.controller";
import { controlsController } from "bti_framework/Frame/controls/controlsController";
import { utils } from "bti_framework/utils/Utils/Utils";
import Event from "sap/ui/base/Event";
import { $TableRowSelectionChangeEventParameters } from "sap/ui/table/Table";
import VBox from "sap/m/VBox";
import { RelatorioVendasTypes } from "../type";

export class RenderSalesTable extends BaseSection<RelatorioController> {
    public async run() {
        let table = await controlsController.renderTable({
            config: {
                id: "cantina_relatorio_vendas",
                title: "Vendas",
                titlePosition: "panel",
            },
            columns: [
                { label: "ID", path: "IdSalesAppointment" },
                { label: "Operador", path: "Users/Name" },
                { label: "Cliente", path: "ClientName" },
                { label: "Valor cobrado", path: "AmountCharged", formatter: utils.Formatters.priceFormatter },
                { label: "Forma de pagamento", path: "PaymentMethod" },
                { label: "Observação", path: "Observation", formatter: (obs) => obs || "-" },
                { label: "Data", path: "CreatedDate", formatter: utils.Formatters.dateTimeFormatter },
            ],
            data: this.instance.getModel("salesTable"),
        })

        table.getTable().attachRowSelectionChange(this.onSelectionChange.bind(this))

        table.getTable().setVisibleRowCountMode("Fixed")
        table.getTable().setVisibleRowCount(10)

        table.component.setExpandable(true)

        this.instance.getById<VBox>("vbox").addItem(table.component)

        this.instance.salesTable = table
    }

    private onSelectionChange(event: Event<$TableRowSelectionChangeEventParameters>) {
        let context = event.getParameter("rowContext")

        let data = context?.getObject() as RelatorioVendasTypes.SalesAppointments

        this.instance.selectedRow = data

        if (data) {
            this.instance.getModel("itemsTable").setData(data.StockConsumptions)
            this.instance.getModel("page").setProperty("/SelectedRow", data)
        }
    }
}