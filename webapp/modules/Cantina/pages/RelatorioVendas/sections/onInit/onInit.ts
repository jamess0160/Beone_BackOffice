import { BaseSection } from "bti_framework/utils/base/BaseSection";
import RelatorioEmprestimosController from "../../config.controller";
import JSONModel from "sap/ui/model/json/JSONModel";
import { RenderSalesTable } from "./renderTable";
import { controlsController } from "bti_framework/Frame/controls/controlsController";
import IconTabFilter from "sap/m/IconTabFilter";
import VBox from "sap/m/VBox";
import { utils } from "bti_framework/utils/Utils/Utils";
import { Cantina_StockItems_Connection } from "bti_framework/modules/Cantina/connections/StockItems.connection";
import MultiInput from "sap/m/MultiInput";
import Token from "sap/m/Token";

export class OnInit extends BaseSection<RelatorioEmprestimosController> {

    private readonly RenderSalesTable = new RenderSalesTable(this.instance)

    public async run() {
        this.createModels()
        this.loadCombos()

        this.instance.getById<MultiInput>("stockItem").addValidator((args: any) => {
            return new Token({ key: Date.now().toString(), text: args.text })
        })

        await this.renderOverViewTable()
        await this.RenderSalesTable.run()
        await this.renderItemsTable()
    }

    private createModels() {
        this.instance.setModel(new JSONModel({ SelectedIconTabKey: "sales", }), "page")
        this.instance.setModel(new JSONModel({}), "form")
        this.instance.setModel(new JSONModel({}), "combos")
        this.instance.setModel(new JSONModel({}), "payments")
        this.instance.setModel(new JSONModel([]), "overviewTable")
        this.instance.setModel(new JSONModel([]), "salesTable")
        this.instance.setModel(new JSONModel([]), "itemsTable")
    }

    private async loadCombos() {
        try {
            this.instance.getModel("combos").setData(await utils.resolvePromiseObj({
                stockItems: Cantina_StockItems_Connection.getAll()
            }))
        } catch (error) {
            utils.HandleError.run(error, "Ocorreu um erro ao carregar os combos!")
        }
    }

    private async renderOverViewTable() {
        let table = await controlsController.renderTable({
            config: {
                id: "cantina_relatorio_overview",
                title: "Resumo",
                titlePosition: "panel"
            },
            columns: [
                { label: "Item do estoque", path: "StockItem" },
                { label: "Quantidade vendida", path: "SelledQuantity" },
                { label: "Quantidade de vendas", path: "SalesQuantity" },
                { label: "Faturamento", path: "TotalRevenue", formatter: utils.Formatters.priceFormatter },
                { label: "Lucro previsto", path: "TotalProfit", formatter: utils.Formatters.priceFormatter },
            ],
            data: this.instance.getModel("overviewTable"),
        })

        table.getTable().setVisibleRowCountMode("Fixed")
        table.getTable().setVisibleRowCount(10)

        table.component.addStyleClass("sapUiSmallMarginBottom")
        table.component.setExpandable(true)

        this.instance.getById<VBox>("vbox").addItem(table.component)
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