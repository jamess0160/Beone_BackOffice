import { CantinaNamespace } from "root/modules/Cantina/types";
import { Cantina_SalesAppointments_model } from "../../SalesAppointments.model";

export class CreateSalesAppointments {
    public run(data: CantinaNamespace.CreateSalesAppointment, IdUser: number) {
        return Cantina_SalesAppointments_model.create({
            IdUser: IdUser,
            ClientName: data.ClientName,
            AmountCharged: data.AmountCharged,
            AdicionalItems: data.AdicionalItems,
            PaymentMethod: data.PaymentMethod,
            Observation: data.Observation,
        })
    }
}