import { BaseSection } from "bti_framework/utils/base/BaseSection";
import RelatorioReservasController from "../../config.controller";
import { RelatorioReservasTypes } from "../type";
import moment from "moment";
import DatePicker from "sap/m/DatePicker";

export class ValidateDate extends BaseSection<RelatorioReservasController> {
    public run(type: "start" | "end") {
        let formData: RelatorioReservasTypes.FormData = this.instance.getModel("form").getData()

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

            this.instance.getById<DatePicker>("endDate").setValue(new Date().toLocaleDateString('pt-br'))
        }

        if (type === "end") {
            let dateDiff = moment(formData.endDate, "DD/MM/YYYY").diff(moment(), "days")

            if (dateDiff < 0) {
                return
            }

            this.instance.getById<DatePicker>("startDate").setValue(new Date().toLocaleDateString('pt-br'))
        }
    }
}