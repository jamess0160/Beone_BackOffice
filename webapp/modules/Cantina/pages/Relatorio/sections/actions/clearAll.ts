import { BaseSection } from "bti_framework/utils/base/BaseSection";
import RelatorioEmprestimosController from "../../config.controller";

export class ClearAll extends BaseSection<RelatorioEmprestimosController> {
    public run() {
        this.instance.getModel("page").setData({})
        this.instance.getModel("form").setData({})
        this.instance.getModel("table").setData([])
    }
}