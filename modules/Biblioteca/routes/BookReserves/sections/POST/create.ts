import { APIError } from "root/Utils/Logs";
import { Biblioteca_BookReserves_model } from "../../BookReserves.model";
import { BookReserveTypes } from "../types";
import { Biblioteca_BookBorrows_model } from "../../../BookBorrows/BookBorrows.model";

export class CreateBookReserve {
    public async run(data: BookReserveTypes.Create) {
        let lastBookBorrow = await Biblioteca_BookBorrows_model.getLastFromBook(data.IdBook)

        if (!lastBookBorrow || lastBookBorrow.ReturnDate) {
            throw new APIError({
                msg: "Esse livro não está emprestado e pode ser feito a reserva!",
                status: 406,
            })
        }

        return Biblioteca_BookReserves_model.create(data)
    }
}