import { APIError } from "root/Utils/Logs";
import moment from "moment";
import { class_Biblioteca_BookBorrows_model } from "../../BookBorrows.model";
import { BookBorrowTypes } from "../types";
import { class_Biblioteca_LateFines_model } from "../../../LateFines/LateFines.model";
import { KnexConnectionType } from "root/Utils/Connections/Knex/KnexConnection";
import { class_Biblioteca_BookReserves_model } from "../../../BookReserves/BookReserves.model";

export class CreateBookBorrow {

    private readonly Biblioteca_BookBorrows_model: class_Biblioteca_BookBorrows_model
    private readonly Biblioteca_LateFines_model: class_Biblioteca_LateFines_model
    private readonly Biblioteca_BookReserves_model: class_Biblioteca_BookReserves_model

    constructor(tx: KnexConnectionType) {
        this.Biblioteca_BookBorrows_model = new class_Biblioteca_BookBorrows_model(tx)
        this.Biblioteca_LateFines_model = new class_Biblioteca_LateFines_model(tx)
        this.Biblioteca_BookReserves_model = new class_Biblioteca_BookReserves_model(tx)
    }

    public async run(data: BookBorrowTypes.Create) {
        let lastBookBorrow = await this.Biblioteca_BookBorrows_model.getLastFromBook(data.IdBook)
        let subscriptionFines = await this.getSubscriptionFines(data.IdSubscription)

        if (lastBookBorrow && !lastBookBorrow.ReturnDate) {
            throw new APIError({
                msg: "Esse livro não está disponivel para empréstimo!",
                status: 406,
            })
        }

        if (subscriptionFines) {
            throw new APIError({
                msg: `Esse membro possui uma multa de atraso de ${subscriptionFines.FineValue.toLocaleString("pt-br", { style: "currency", currency: "BRL" })} faça o recebimento da multa antes de continuar!`,
                status: 406,
            })
        }

        await this.Biblioteca_BookBorrows_model.create({
            IdBook: data.IdBook,
            IdSubscription: data.IdSubscription,
            ExpectedReturnDate: moment().add(1, "week").toDate(),
        })

        await this.Biblioteca_BookReserves_model.finishAllFromBookAndSubscription(data.IdBook, data.IdSubscription)

        return { msg: "Sucesso!" }
    }

    private async getSubscriptionFines(IdSubscription: number) {
        let unpaidFines = await this.Biblioteca_LateFines_model.getAllUnpaid().joinActives({
            BookBorrows: { selfPath: "IdBookBorrow", type: "single" }
        })

        return unpaidFines.find((item) => item.BookBorrows?.IdSubscription === IdSubscription)
    }
}