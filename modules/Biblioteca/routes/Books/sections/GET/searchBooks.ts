import { Database } from "root/Utils/Database"
import { Biblioteca_Books_model } from "../../Books.model"
import { Biblioteca_BookBorrows_model } from "../../../BookBorrows/BookBorrows.model"
import { Utils } from "root/Utils/Utils/Utils"
import { Biblioteca_BookReserves_model } from "../../../BookReserves/BookReserves.model"

export class SearchBooks {
    public async run(Search?: string): Promise<ResultBookData[]> {
        let data = await this.getData(Search)
        let status = await this.getBooksStatus(data)

        return data.map((item) => {
            return {
                IdBook: item.IdBook,
                Title: item.Title,
                AuthorName: item.Authors?.Name || "Sem autor",
                Status: status[item.IdBook],
            }
        })
    }

    private getData(Search?: string) {
        let query = Biblioteca_Books_model.getAllActive()

        if (Search) {
            query.whereLike("Title", `%${Search}%`)
        }

        return query.joinActives({
            Authors: { selfPath: "IdAuthor", type: "single" },
        })
    }

    private async getBooksStatus(books: Database.Books[]): Promise<Record<number, ResultBookData['Status']>> {

        let IdsBooks = books.map((item) => item.IdBook)

        if (IdsBooks.length === 0) {
            return {}
        }

        let result = await Utils.resolveObjectPromises({
            lastBookBorrows: Biblioteca_BookBorrows_model.getLastFromBooks(IdsBooks),
            lastBookReserves: Biblioteca_BookReserves_model.getLastFromBooks(IdsBooks),
        })

        let bookBorrowDictionary = result.lastBookBorrows.reduce<Record<number, Database.BookBorrows>>((old, item) => {

            old[item.IdBook] = item

            return old
        }, {})

        let bookReserveDictionary = result.lastBookReserves.reduce<Record<number, Database.BookReserves>>((old, item) => {

            old[item.IdBook] = item

            return old
        }, {})

        return books.reduce<Record<number, ResultBookData['Status']>>((old, item) => {

            let lastBookBorrow = bookBorrowDictionary[item.IdBook]
            let lastBookReserve = bookReserveDictionary[item.IdBook]

            if (!lastBookBorrow && !lastBookReserve) {
                old[item.IdBook] = "Disponivel"
                return old
            }

            if (lastBookBorrow?.ReturnDate && lastBookReserve?.Finished) {
                old[item.IdBook] = "Disponivel"
                return old
            }

            if (lastBookBorrow?.ReturnDate && lastBookReserve?.Finished === false) {
                old[item.IdBook] = "Reservado"
                return old
            }

            if (lastBookBorrow && !lastBookBorrow?.ReturnDate) {
                old[item.IdBook] = "Emprestado"
                return old
            }

            return old
        }, {})
    }
}

interface ResultBookData {
    IdBook: number
    Title: string
    AuthorName: string
    Status: "Disponivel" | "Reservado" | "Emprestado"
}