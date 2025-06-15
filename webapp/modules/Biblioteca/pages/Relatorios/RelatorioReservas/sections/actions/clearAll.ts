import { BaseSection } from "bti_framework/utils/base/BaseSection";
import RelatorioReservasController from "../../config.controller";

export class ClearAll extends BaseSection<RelatorioReservasController> {
    public run() {
        this.instance.getModel("form").setData({})
        this.instance.getModel("table").setData([])
    }
}