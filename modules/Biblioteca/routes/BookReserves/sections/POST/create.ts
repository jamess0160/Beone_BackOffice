import { APIError } from "root/Utils/Logs";
import { Biblioteca_BookReserves_model } from "../../BookReserves.model";
import { BookReserveTypes } from "../types";
import { Biblioteca_BookBorrows_model } from "../../../BookBorrows/BookBorrows.model";
import { Utils } from "root/Utils/Utils/Utils";
import { Database } from "root/Utils/Database";
import { messageController } from "root/modules/Base/routes/Utils/sections/MessageController";

export class CreateBookReserve {
    public async run(data: BookReserveTypes.Create, MessageKey: string) {

        let result = await Utils.resolveObjectPromises({
            lastBookBorrow: Biblioteca_BookBorrows_model.getLastFromBook(data.IdBook),
            activeReserves: Biblioteca_BookReserves_model.getActivesFromBook(data.IdBook)
        })

        let subscriptionReserve = result.activeReserves.some((item) => item.IdSubscription === data.IdSubscription)

        if (subscriptionReserve) {
            return this.removeBookReserve(data, MessageKey)
        } else {
            return this.createBookReserve(data, result)
        }
    }

    private createBookReserve(data: BookReserveTypes.Create, result: PromiseResult) {
        let isBookAvailable = !result.lastBookBorrow || result.lastBookBorrow.ReturnDate
        let isBookReserved = result.activeReserves.length !== 0

        if (isBookAvailable && isBookReserved === false) {
            throw new APIError({
                msg: "Esse livro está disponivel para emprestimo e não é necessário fazer a reserva!",
                type: "information",
                status: 406,
            })
        }

        return Biblioteca_BookReserves_model.create(data)
    }

    private async removeBookReserve(data: BookReserveTypes.Create, MessageKey: string) {
        let action = await messageController.sendMessage("Este livro já está resevado para este membro, deseja remover a reserva?", ["Sim", "Não"], MessageKey, "default")

        if (action === "Não") {
            throw new APIError({
                msg: "Operação cancelada!",
                type: "information",
                status: 406,
            })
        }

        await Biblioteca_BookReserves_model.finishAllFromBookAndSubscription(data.IdBook, data.IdSubscription)

        throw new APIError({
            msg: "Reserva removida com sucesso!",
            type: "success",
            status: 406,
        })
    }
}

interface PromiseResult {
    lastBookBorrow: Database.BookBorrows | undefined;
    activeReserves: Database.BookReserves[];
}