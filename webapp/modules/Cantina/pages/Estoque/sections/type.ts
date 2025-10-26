export namespace EstoqueTypes {
    export interface SendApiData {
        Description: string
        TotalQuantity: number
        UnitySalesValue: number
        UnityCost: number
    }

    export interface TileData {
        TotalQuantity: number
        TotalValue: number
        TotalCost: number
    }
}