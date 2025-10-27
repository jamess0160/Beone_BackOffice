export namespace CantinaTypes {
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
        StockItems: StockItems[]
    }

    export interface StockItems {
        IdStockItem: number
        Quantity: number
    }

    export interface ReportPayload {
        StartDate: string
        EndDate: string
        PaymentMethod?: string
    }
}