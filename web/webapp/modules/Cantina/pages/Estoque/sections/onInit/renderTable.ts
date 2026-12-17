import { BaseSection } from "bti_framework/utils/base/BaseSection";
import EstoqueController from "../../config.controller";
import { controlsController } from "bti_framework/Frame/controls/controlsController";
import Event from "sap/ui/base/Event";
import { $TableRowSelectionChangeEventParameters } from "sap/ui/table/Table";
import { Database } from "bti_framework/utils/Database";
import { utils } from "bti_framework/utils/Utils/Utils";
import DynamicPage from "sap/f/DynamicPage";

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
                { label: "Valor de venda unitário", path: "UnitySalesValue", formatter: utils.Formatters.priceFormatter },
                { label: "Custo unitário", path: "UnityCost", formatter: utils.Formatters.priceFormatter },
            ],
            data: this.instance.getModel("table")
        })

        table.getTable().attachRowSelectionChange(this.onSelectionChange.bind(this))

        table.getTable().setVisibleRowCountMode("Fixed")
        table.getTable().setVisibleRowCount(10)

        this.instance.getById<DynamicPage>("page").setContent(table.component)
    }

    private onSelectionChange(event: Event<$TableRowSelectionChangeEventParameters>) {
        let context = event.getParameter("rowContext")

        let data = context?.getObject() as Database.StockItems

        if (!data) {
            this.instance.selectedRow = undefined
            return
        }

        if (this.instance.selectedRow && data.IdStockItem === this.instance.selectedRow.IdStockItem) {
            this.instance.selectedRow = undefined
            return
        }

        this.instance.selectedRow = data
    }
}