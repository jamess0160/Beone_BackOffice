import { BaseSection } from "bti_framework/utils/base/BaseSection";
import EstoqueController from "../../config.controller";
import JSONModel from "sap/ui/model/json/JSONModel";
import { RenderTable } from "../onInit/renderTable";
import { EstoqueTypes } from "../type";
import { utils } from "bti_framework/utils/Utils/Utils";

export class OnInit extends BaseSection<EstoqueController> {

    private readonly RenderTable = new RenderTable(this.instance)

    public run() {
        this.createModels()
        this.RenderTable.run()

        utils.pooling(() => {
            return this.instance.LoadData.run()
        }, 5000, "Ocorreu um erro ao carregar os dados!", this.instance)
    }

    private createModels() {
        this.instance.setModel(new JSONModel(), "table")
        this.instance.setModel(new JSONModel({
            TotalQuantity: 0,
            TotalValue: 0,
            TotalCost: 0,
        } satisfies EstoqueTypes.TileData), "tiles")
    }
}