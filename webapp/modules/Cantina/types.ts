export namespace CantinaTypes {

    export enum PaymentMethods {
        Pix = "Pix",
        Dinheiro = "Dinheiro",
        Credito = "Credito",
        Debito = "Debito",
        Divida = "Divida",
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
}