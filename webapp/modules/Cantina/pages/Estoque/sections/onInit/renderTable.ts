import { BaseSection } from "bti_framework/utils/base/BaseSection";
import EstoqueController from "../../config.controller";
import { controlsController } from "bti_framework/Frame/controls/controlsController";
import VBox from "sap/m/VBox";
import Event from "sap/ui/base/Event";
import { $TableRowSelectionChangeEventParameters } from "sap/ui/table/Table";
import { Database } from "bti_framework/utils/Database";
import { utils } from "bti_framework/utils/Utils/Utils";

export class RenderTable extends BaseSection<EstoqueController> {

    public async run() {
        let table = await controlsController.renderTable({
            config: {
                id: "estoque",
                title: "Estoque"
            },
            columns: [
                { label: "ID", path: "IdStockItem" },
                { label: "Descrição", path: "Description" },
                { label: "Quantidade", path: "TotalQuantity" },
                { label: "Quantidade consumida", path: "ConsumedQuantity" },
                { label: "Valor de venda unitário", path: "UnitySalesValue" },
                { label: "Custo unitário", path: "UnityCost" },
                { label: "Data de expiração", path: "ExpirationDate", formatter: this.formatExpirationDate },
            ],
            data: this.instance.getModel("table")
        })

        table.getTable().attachRowSelectionChange(this.onSelectionChange.bind(this))

        table.getTable().setVisibleRowCountMode("Fixed")
        table.getTable().setVisibleRowCount(10)

        this.instance.getById<VBox>("vbox").addItem(table.component)
    }

    private onSelectionChange(event: Event<$TableRowSelectionChangeEventParameters>) {
        let context = event.getParameter("rowContext")

        let data = context?.getObject() as Database.StockItems

        this.instance.selectedRow = data
    }

    private formatExpirationDate(date?: string) {
        if (!date) {
            return "-"
        }

        return utils.Formatters.dateFormatter(date)
    }
}