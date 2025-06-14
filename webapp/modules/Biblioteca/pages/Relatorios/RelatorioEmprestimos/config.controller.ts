import BaseController from "bti_framework/utils/base/BaseController";
import MessageBox from "sap/m/MessageBox";
import { RelatorioEmprestimosTypes } from "./sections/type";
import moment from "moment";
import DatePicker from "sap/m/DatePicker";
import Event from "sap/ui/base/Event";
import { $ComboBoxSelectionChangeEventParameters } from "sap/m/ComboBox";

export default class RelatorioEmprestimosController extends BaseController {

    public onInit(): void { }

    public validateDate(type: "start" | "end") {
        let formData: RelatorioEmprestimosTypes.FormData = this.getModel("form").getData()

        if (type === "start" && formData.endDate) {
            return
        }

        if (type === "end" && formData.startDate) {
            return
        }

        if (type === "start") {
            let dateDiff = moment(formData.startDate, "DD/MM/YYYY").diff(moment(), "days")

            if (dateDiff > 0) {
                return
            }

            this.getById<DatePicker>("endDate").setValue(new Date().toLocaleDateString('pt-br'))
        }

        if (type === "end") {
            let dateDiff = moment(formData.endDate, "DD/MM/YYYY").diff(moment(), "days")

            if (dateDiff < 0) {
                return
            }

            this.getById<DatePicker>("startDate").setValue(new Date().toLocaleDateString('pt-br'))
        }
    }

    public onDateRangeChange(event: Event<$ComboBoxSelectionChangeEventParameters>) {
        let item = event.getParameter("selectedItem")

        let bool = Boolean(item?.getKey())

        this.getById<DatePicker>("startDate").setEnabled(!bool)
        this.getById<DatePicker>("endDate").setEnabled(!bool)
    }
}
