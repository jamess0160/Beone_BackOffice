import { BaseSection } from "bti_framework/utils/base/BaseSection";
import ApontamentoController from "../config.controller";
import { utils } from "bti_framework/utils/Utils/Utils";

export class ClearForm extends BaseSection<ApontamentoController> {
    public async run(skipConfirmation: boolean = false) {

        if (skipConfirmation === false) {
            let action = await utils.asyncMessageBox("confirm", "Deseja mesmo limpar o formulário?")

            if (action !== "OK") {
                return
            }
        }

        this.instance.StockItemsFormManager.ClearItems.run()

        let model = this.instance.getModel("form")

        let dataInput = model.getProperty("/dateInput")

        model.setData(structuredClone(this.instance.defaultForm))
        model.setProperty("/dateInput", dataInput)
    }
}