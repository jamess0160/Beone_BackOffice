import { Cantina_SalesAppointments_model } from "../../SalesAppointments.model";

export class DeleteSalesAppointments {
    public run(IdSalesAppointment: number) {
        return Cantina_SalesAppointments_model.delete(IdSalesAppointment)
    }
}