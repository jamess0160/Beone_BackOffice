export namespace CantinaNamespace {
    export enum PaymentMethods {
        Pix = "Pix",
        Dinheiro = "Dinheiro",
        Divida = "Divida"
    }

    export interface CreateSalesAppointment {
        ClientName: string
        AmountCharged: number
        PaymentMethod: PaymentMethods
        Observation: string
        StockItems: Array<{
            IdStockItem: number
            Quantity: number
        }>
    }

    export interface ReportPayload {
        StartDate: string
        EndDate: string
        PaymentMethod?: string
    }
}