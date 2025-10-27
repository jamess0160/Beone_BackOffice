import { Database } from "bti_framework/utils/Database"

export namespace RelatorioVendasTypes {
    export interface FormData {
        startDate: string
        endDate: string
        dataRange: string
        PaymentMethod?: string
    }

    export interface SalesAppointments extends Database.SalesAppointments {
        StockConsumptions: StockConsumptions[]
    }

    interface StockConsumptions extends Database.StockConsumptions {
        StockItems: Database.StockItems
    }
}