import { BaseSection } from "bti_framework/utils/base/BaseSection";
import ApontamentoController from "../config.controller";

export class ClearForm extends BaseSection<ApontamentoController> {
    public run() {
        this.instance.getModel("form").setData(structuredClone(this.instance.defaultForm))
        this.instance.StockItemsFormManager.ClearItems.run()
    }
}