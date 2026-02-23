import { BaseSection } from "bti_framework/utils/base/BaseSection";
import ApontamentoController from "../config.controller";
import { utils } from "bti_framework/utils/Utils/Utils";

export class ClearForm extends BaseSection<ApontamentoController> {
    public async run() {

        let action = await utils.asyncMessageBox("confirm", "Deseja mesmo limpar o formulário?")

        if (action !== "OK") {
            return
        }

        this.instance.StockItemsFormManager.ClearItems.run()
        this.instance.getModel("form").setData(structuredClone(this.instance.defaultForm))
    }
}