export namespace CantinaNamespace {

    export enum PaymentMethods {
        Pix = "Pix",
        Dinheiro = "Dinheiro",
        Divida = "Divida"
    }

    export interface CreateSalesAppointment {
        ClientName: string
        AmountCharged: string
        AdicionalItems: string
        PaymentMethod: string
        Observation: string
    }
}