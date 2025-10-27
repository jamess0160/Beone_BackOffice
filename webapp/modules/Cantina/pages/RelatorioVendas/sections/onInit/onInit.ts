import { BaseSection } from "bti_framework/utils/base/BaseSection";
import RelatorioEmprestimosController from "../../config.controller";
import JSONModel from "sap/ui/model/json/JSONModel";
import { RenderSalesTable } from "./renderTable";
import { controlsController } from "bti_framework/Frame/controls/controlsController";
import IconTabFilter from "sap/m/IconTabFilter";

export class OnInit extends BaseSection<RelatorioEmprestimosController> {

    private readonly RenderSalesTable = new RenderSalesTable(this.instance)

    public run() {
        this.createModels()
        this.RenderSalesTable.run()
        this.renderItemsTable()
    }

    private createModels() {
        this.instance.setModel(new JSONModel({
            SelectedIconTabKey: "sales",
        }), "page")
        this.instance.setModel(new JSONModel({}), "form")
        this.instance.setModel(new JSONModel([]), "salesTable")
        this.instance.setModel(new JSONModel([]), "itemsTable")
    }

    private async renderItemsTable() {
        let table = await controlsController.renderTable({
            config: {
                id: "cantina_relatorio_items",
                title: "Items",
            },
            columns: [
                { label: "ID", path: "IdStockConsumtion" },
                { label: "Descrição", path: "StockItems/Description" },
                { label: "Quantidade", path: "Quantity" },
            ],
            data: this.instance.getModel("itemsTable"),
        })

        table.getTable().setVisibleRowCountMode("Fixed")
        table.getTable().setVisibleRowCount(10)

        this.instance.getById<IconTabFilter>("itemsFilter").addContent(table.component)
    }
}