import { CantinaTypes } from "root/modules/Cantina/types";
import { Cantina_SalesAppointments_model } from "../../SalesAppointments.model";
import moment from "moment";

export class GetSalesAppointmentsReport {
    public run(data: CantinaTypes.ReportPayload) {

        let startDate = moment(data.StartDate, "DD/MM/YYYY").startOf("day").toDate()
        let endDate = moment(data.EndDate, "DD/MM/YYYY").endOf("day").toDate()

        let query = Cantina_SalesAppointments_model.getBydate(startDate, endDate)

        if (data.PaymentMethod) {
            query.where("PaymentMethod", data.PaymentMethod)
        }

        return query.joinActives({
            StockConsumptions: {
                selfPath: "IdSalesAppointment",
                type: "multi",
                append(knex) {
                    return knex.joinActives({
                        StockItems: { selfPath: "IdStockItem", type: "single" }
                    })
                },
            },
            Users: {
                selfPath: "IdUser",
                type: "single"
            }
        })
    }
}