export namespace ConsultaLivrosTypes {
    export interface TableData {
        IdBook: number
        Title: string
        AuthorName: string
        Status: "Disponivel" | "Reservado" | "Emprestado"
        BorrowerName: string | null
        Reserves: BookReserve[]
    }

    export interface BookReserve {
        IdBookReserve: number
        MemberName: string
        CreatedDate: string
    }
}