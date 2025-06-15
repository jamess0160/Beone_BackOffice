import { APIError } from "root/Utils/Logs";
import moment from "moment";
import { class_Biblioteca_BookBorrows_model } from "../../../BookBorrows.model";
import { KnexConnectionType } from "root/Utils/Connections/Knex/KnexConnection";
import { class_Biblioteca_BookReserves_model } from "../../../../BookReserves/BookReserves.model";
import { ValidateSubscription } from "./validateSubscription";

export class CreateBookBorrow {

    private readonly Biblioteca_BookBorrows_model: class_Biblioteca_BookBorrows_model
    private readonly Biblioteca_BookReserves_model: class_Biblioteca_BookReserves_model

    private readonly ValidateSubscription: ValidateSubscription

    constructor(tx: KnexConnectionType) {
        this.Biblioteca_BookBorrows_model = new class_Biblioteca_BookBorrows_model(tx)
        this.Biblioteca_BookReserves_model = new class_Biblioteca_BookReserves_model(tx)
        this.ValidateSubscription = new ValidateSubscription(tx)
    }

    public async run(data: Create, IdOperatorUser: number) {

        await this.validateLastBookBorrow(data.IdBook)
        await this.validateBookReserve(data.IdBook, data.IdSubscription)

        await this.ValidateSubscription.run(data.IdSubscription, IdOperatorUser)

        await this.Biblioteca_BookBorrows_model.create({
            IdBook: data.IdBook,
            IdSubscription: data.IdSubscription,
            ExpectedReturnDate: moment().add(1, "week").toDate(),
        })

        await this.Biblioteca_BookReserves_model.finishAllFromBookAndSubscription(data.IdBook, data.IdSubscription)

        return { msg: "Sucesso!" }
    }

    private async validateLastBookBorrow(IdBook: number) {
        let lastBookBorrow = await this.Biblioteca_BookBorrows_model.getLastFromBook(IdBook).joinActives({
            Subscriptions: {
                selfPath: "IdSubscription",
                type: 'single',
                append(knex) {
                    return knex.joinActives({
                        Users: { selfPath: "IdUser", type: "single" }
                    })
                },
            }
        })

        if (lastBookBorrow && !lastBookBorrow.ReturnDate) {
            throw new APIError({
                msg: `Esse livro não está disponivel para empréstimo! Ele está emprestado para o usuário "${lastBookBorrow.Subscriptions?.Users?.Name}"`,
                status: 406,
            })
        }
    }

    private async validateBookReserve(IdBook: number, IdSubscription: number) {
        let currentBookReserve = await this.Biblioteca_BookReserves_model.getActivesFromBook(IdBook).first().joinActives({
            Subscriptions: {
                selfPath: "IdSubscription",
                type: 'single',
                append(knex) {
                    return knex.joinActives({
                        Users: { selfPath: "IdUser", type: "single" }
                    })
                },
            }
        })

        if (currentBookReserve && currentBookReserve.IdSubscription !== IdSubscription) {
            throw new APIError({
                msg: `Esse livro não está disponivel para empréstimo! Ele está reservado para o usuário "${currentBookReserve.Subscriptions?.Users?.Name}"`,
                status: 406,
            })
        }
    }

}

interface Create {
    IdBook: number
    IdSubscription: number
}