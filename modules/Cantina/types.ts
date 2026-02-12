export namespace CantinaTypes {
    export enum PaymentMethods {
        Pix = "Pix",
        Dinheiro = "Dinheiro",
        Credito = "Credito",
        Debito = "Debito",
        Divida = "Divida",
    }

    export interface CreateSalesAppointment {
        PaymentMethod: PaymentMethods
        Observation: string
        StockItems: StockItems[]
        ClientName?: string
        ClientCellphone?: string
        CreatedDate?: string
    }

    export interface StockItems {
        IdStockItem: number
        Quantity: number
        Price: number
    }

    export interface ReportPayload {
        StartDate: string
        EndDate: string
        PaymentMethods?: string[]
        StockFilter?: string[]
    }
}