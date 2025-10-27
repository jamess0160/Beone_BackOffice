import { Database } from "bti_framework/utils/Database"

export namespace EstoqueTypes {
    export interface SendApiData {
        Description: string
        TotalQuantity: number
        UnitySalesValue: number
        UnityCost: number
        ExpirationDate: string
    }

    export interface TileData {
        TotalQuantity: number
        TotalValue: number
        TotalCost: number
    }

    export interface StockItems extends Database.StockItems {
        ConsumedQuantity: number
    }
}