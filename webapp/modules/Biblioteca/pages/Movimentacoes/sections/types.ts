export namespace EmprestimoTypes {
    export interface Formdata {
        Action: "borrow" | "reserve" | "devolution" | "finePayment"
        IdSubscription: string
        IdBook: string
    }
}