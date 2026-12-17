import { APIError } from "root/Utils/Logs";
import { Biblioteca_BookReserves_model } from "../../BookReserves.model";
import { BookReserveTypes } from "../types";

export class CancelBookReserve {
    public async run(data: BookReserveTypes.Cancel) {

        let activeReserves = await Biblioteca_BookReserves_model.getActivesFromBook(data.IdBook)

        let subscriptionReserve = activeReserves.some((item) => item.IdSubscription === data.IdSubscription)

        if (!subscriptionReserve) {
            throw new APIError({
                msg: "Não existe reserva em aberto deste livro para este membro!",
                type: "information",
                status: 406,
            })
        }

        await Biblioteca_BookReserves_model.finishAllFromBookAndSubscription(data.IdBook, data.IdSubscription)

        return {}
    }
}
