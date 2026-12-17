import { Biblioteca_Books_model } from "../../Books.model"
import { Biblioteca_BookBorrows_model } from "../../../BookBorrows/BookBorrows.model"
import { Utils } from "root/Utils/Utils/Utils"
import { Biblioteca_BookReserves_model } from "../../../BookReserves/BookReserves.model"

export class SearchBooks {
    public async run(Search?: string): Promise<ResultBookData[]> {
        let data = await this.getData(Search)
        let movements = await this.getBooksMovements(data.map((item) => item.IdBook))

        return data.map((item) => {
            let isBorrowed = item.IdBook in movements.borrowerDictionary
            let reserves = movements.bookReservesDictionary[item.IdBook] || []

            return {
                IdBook: item.IdBook,
                Title: item.Title,
                AuthorName: item.Authors?.Name || "Sem autor",
                Status: this.getStatus(isBorrowed, reserves.length),
                BorrowerName: isBorrowed ? movements.borrowerDictionary[item.IdBook] : null,
                Reserves: reserves,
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

    private async getBooksMovements(IdsBooks: number[]) {

        if (IdsBooks.length === 0) {
            return { borrowerDictionary: {}, bookReservesDictionary: {} } as BooksMovements
        }

        let result = await Utils.resolveObjectPromises({
            lastBookBorrows: Biblioteca_BookBorrows_model.getLastFromBooks(IdsBooks).joinActives({
                Subscriptions: {
                    selfPath: "IdSubscription",
                    type: "single",
                    append(knex) {
                        return knex.joinActives({
                            Users: { selfPath: "IdUser", type: "single" }
                        })
                    },
                }
            }),
            activeReserves: Biblioteca_BookReserves_model.getActivesFromBooks(IdsBooks).joinActives({
                Subscriptions: {
                    selfPath: "IdSubscription",
                    type: "single",
                    append(knex) {
                        return knex.joinActives({
                            Users: { selfPath: "IdUser", type: "single" }
                        })
                    },
                }
            }),
        })

        // Só entram livros cujo último empréstimo ainda não foi devolvido
        let borrowerDictionary = result.lastBookBorrows.reduce<BooksMovements['borrowerDictionary']>((old, item) => {
            if (!item.ReturnDate) {
                old[item.IdBook] = item.Subscriptions?.Users?.Name || null
            }
            return old
        }, {})

        // activeReserves já vem ordenado por IdBookReserve asc (ordem da fila)
        let bookReservesDictionary = result.activeReserves.reduce<BooksMovements['bookReservesDictionary']>((old, item) => {
            old[item.IdBook] ??= []
            old[item.IdBook].push({
                IdBookReserve: item.IdBookReserve,
                MemberName: item.Subscriptions?.Users?.Name || "",
                CreatedDate: item.CreatedDate.toString(),
            })
            return old
        }, {})

        return { borrowerDictionary, bookReservesDictionary }
    }

    private getStatus(isBorrowed: boolean, activeReservesCount: number): ResultBookData['Status'] {
        if (isBorrowed) {
            return "Emprestado"
        }

        if (activeReservesCount > 0) {
            return "Reservado"
        }

        return "Disponivel"
    }
}

interface BooksMovements {
    borrowerDictionary: Record<number, string | null>
    bookReservesDictionary: Record<number, ResultBookReserve[]>
}

interface ResultBookReserve {
    IdBookReserve: number
    MemberName: string
    CreatedDate: string
}

interface ResultBookData {
    IdBook: number
    Title: string
    AuthorName: string
    Status: "Disponivel" | "Reservado" | "Emprestado"
    BorrowerName: string | null
    Reserves: ResultBookReserve[]
}
