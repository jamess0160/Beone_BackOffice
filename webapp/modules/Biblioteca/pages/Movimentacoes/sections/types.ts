export namespace EmprestimoTypes {
    export interface Formdata {
        Action: "borrow" | "reserve" | "devolution"
        IdSubscription: string
        IdBook: string
    }
}