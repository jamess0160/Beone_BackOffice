import { BaseSection } from "bti_framework/utils/base/BaseSection";
import RelatorioEmprestimosController from "../../config.controller";
import DatePicker from "sap/m/DatePicker";

export class ClearAll extends BaseSection<RelatorioEmprestimosController> {
    public run() {
        this.instance.getModel("page").setData({
            SelectedIconTabKey: "sales",
        })
        this.instance.getModel("form").setData({})
        this.instance.getModel("salesTable").setData([])
        this.instance.getModel("itemsTable").setData([])

        this.instance.getById<DatePicker>("endDate").setEnabled(true)
        this.instance.getById<DatePicker>("startDate").setEnabled(true)
    }
}