export namespace BookReserveTypes {
    export interface Create {
        IdBook: number
        IdSubscription: number
    }

    export interface Cancel {
        IdBook: number
        IdSubscription: number
    }
}