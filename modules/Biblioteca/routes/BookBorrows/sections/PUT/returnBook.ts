import { APIError } from "root/Utils/Logs"
import { class_Biblioteca_BookBorrows_model } from "../../BookBorrows.model"
import { KnexConnectionType } from "root/Utils/Connections/Knex/KnexConnection"
import { class_Biblioteca_LateFines_model } from "../../../LateFines/LateFines.model"
import moment from "moment"
import { Database } from "root/Utils/Database"
import { messageController } from "root/modules/Base/routes/Utils/sections/MessageController"

export class ReturnBook {

    private readonly lateTolerance = 2
    private readonly finePerWeek = 5

    private readonly Biblioteca_BookBorrows_model: class_Biblioteca_BookBorrows_model
    private readonly Biblioteca_LateFines_model: class_Biblioteca_LateFines_model

    constructor(tx: KnexConnectionType) {
        this.Biblioteca_BookBorrows_model = new class_Biblioteca_BookBorrows_model(tx)
        this.Biblioteca_LateFines_model = new class_Biblioteca_LateFines_model(tx)
    }

    public async run(IdBook: number, MessageKey: string) {
        let lastBookBorrow = await this.Biblioteca_BookBorrows_model.getLastFromBook(IdBook)

        if (!lastBookBorrow || lastBookBorrow.ReturnDate) {
            throw new APIError({
                msg: "Esse livro não está emprestado!",
                status: 406,
            })
        }

        await this.Biblioteca_BookBorrows_model.update(lastBookBorrow.IdBookBorrow, {
            ReturnDate: new Date()
        })

        let pastWeeks = moment().diff(moment(lastBookBorrow.ExpectedReturnDate), "weeks")

        if (pastWeeks >= this.lateTolerance) {
            await this.createFine(lastBookBorrow, pastWeeks, MessageKey)
        }

        return { msg: "Sucesso!" }
    }

    private async createFine(lastBookBorrow: Database.BookBorrows, pastWeeks: number, MessageKey: string) {

        let FineValue = pastWeeks * this.finePerWeek

        let message = `Essa devolução irá gerar uma multa de ${FineValue.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}, deseja confirmar o pagamento da multa?`

        let result = await messageController.sendMessage(message, ["Sim", "Não"], MessageKey, "default")

        await this.Biblioteca_LateFines_model.create({
            IdBookBorrow: lastBookBorrow.IdBookBorrow,
            FineValue: FineValue,
            PaidDate: result === "Sim" ? new Date() : undefined
        })
    }
}