export namespace EmprestimoTypes {
    export interface Formdata {
        Action: "borrow" | "reserve" | "cancelReserve" | "devolution" | "finePayment"
        IdSubscription: string
        IdBook: string
    }
}