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
        ClientCellphone?: number
        CreatedDate?: string | Date
    }

    export interface StockItems {
        IdStockItem: number
        Quantity: number
        Price: number
    }
}