import { BaseSection } from "bti_framework/utils/base/BaseSection";
import ApontamentoController from "../config.controller";
import JSONModel from "sap/ui/model/json/JSONModel";

export class OnInit extends BaseSection<ApontamentoController> {
    public run() {
        this.loadModels()
    }

    private loadModels() {
        this.instance.setModel(new JSONModel({}), "form")
    }
}