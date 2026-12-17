import { BaseSection } from "bti_framework/utils/base/BaseSection";
import RelatorioMultasController from "../../config.controller";

export class ClearAll extends BaseSection<RelatorioMultasController> {
    public run() {
        this.instance.getModel("form").setData({})
        this.instance.getModel("table").setData([])
    }
}