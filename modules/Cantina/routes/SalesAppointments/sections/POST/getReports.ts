import { CantinaNamespace } from "root/modules/Cantina/types";
import { Cantina_SalesAppointments_model } from "../../SalesAppointments.model";
import moment from "moment";

export class GetSalesAppointmentsReport {
    public run(data: CantinaNamespace.ReportPayload) {

        let startDate = moment(data.startDate, "DD/MM/YYYY").startOf("day").toDate()
        let endDate = moment(data.endDate, "DD/MM/YYYY").endOf("day").toDate()

        return Cantina_SalesAppointments_model.getBydate(startDate, endDate)
    }
}