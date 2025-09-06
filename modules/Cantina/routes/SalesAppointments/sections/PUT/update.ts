import { CantinaNamespace } from "root/modules/Cantina/types";
import { Cantina_SalesAppointments_model } from "../../SalesAppointments.model";

export class UpdateSalesAppointments {
    public run(IdSalesAppointment: number, data: CantinaNamespace.CreateSalesAppointment) {
        return Cantina_SalesAppointments_model.update(IdSalesAppointment, {
            ClientName: data.ClientName,
            AmountCharged: data.AmountCharged,
            AdicionalItems: data.AdicionalItems,
            PaymentMethod: data.PaymentMethod,
            Observation: data.Observation,
            UpdatedDate: new Date()
        })
    }
}