import { BaseSection } from "bti_framework/utils/base/BaseSection";
import MovimentacaoController from "../config.controller";
import JSONModel from "sap/ui/model/json/JSONModel";

export class OnInit extends BaseSection<MovimentacaoController> {
    public async run() {
        this.createModels()
        this.instance.LoadCombos.run()
    }

    private createModels() {
        this.instance.setModel(new JSONModel({}), "form")
        this.instance.setModel(new JSONModel({}), "combos")
    }
}