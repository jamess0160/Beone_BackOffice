export namespace ConsultaLivrosTypes {
    export interface TableData {
        IdBook: number
        Title: string
        AuthorName: string
        Status: "Disponivel" | "Reservado" | "Emprestado"
    }
}