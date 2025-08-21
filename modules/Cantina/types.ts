export namespace CantinaNamespace {
    export enum PaymentMethods {
        Pix = "Pix",
        Dinheiro = "Dinheiro",
        Divida = "Divida"
    }

    export interface CreateSalesAppointment {
        ClientName: string
        AmountCharged: number
        AdicionalItems: string
        PaymentMethod: PaymentMethods
        Observation: string
    }

    export interface ReportPayload {
        startDate: string
        endDate: string
    }
}