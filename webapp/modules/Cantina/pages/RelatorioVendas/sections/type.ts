import { CantinaTypes } from "bti_framework/modules/Cantina/types"
import { Database } from "bti_framework/utils/Database"

export namespace RelatorioVendasTypes {
    export interface FormData {
        startDate: string
        endDate: string
        dataRange: string
        PaymentMethods?: string[]
        StockItems?: string[]
    }

    export interface ReportData {
        IdSalesAppointment: number
        UserName: string
        TotalValue: number
        PaymentMethod: CantinaTypes.PaymentMethods
        ClientName: string
        ClientCellphone: number
        Observation: string
        StockConsumptions: StockConsumptions[]
        CreatedDate: string
    }

    interface StockConsumptions extends Database.StockConsumptions {
        StockItems: Database.StockItems | undefined
    }

    export interface OverViewReport {
        StockItem: string
        SelledQuantity: number
        SalesQuantity: number
        TotalRevenue: number
        TotalProfit: number
    }
}