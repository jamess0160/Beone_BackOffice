import { APIError } from "root/Utils/Logs"
import { class_Biblioteca_BookBorrows_model } from "../../BookBorrows.model"
import { KnexConnection } from "root/Utils/Connections/Knex/KnexConnection"
import { class_Biblioteca_LateFines_model } from "../../../LateFines/LateFines.model"
import moment from "moment"

export class ReturnBook {

    private readonly lateTolerance = 2
    private readonly finePerWeek = 5

    public run(IdBook: number) {
        return KnexConnection.transaction(async (tx) => {
            const Biblioteca_BookBorrows_model = new class_Biblioteca_BookBorrows_model(tx)
            const Biblioteca_LateFines_model = new class_Biblioteca_LateFines_model(tx)

            let lastBookBorrow = await Biblioteca_BookBorrows_model.getLastFromBook(IdBook)

            if (!lastBookBorrow || lastBookBorrow.ReturnDate) {
                throw new APIError({
                    msg: "Esse livro não empréstado!",
                    status: 406,
                })
            }

            await Biblioteca_BookBorrows_model.update(lastBookBorrow.IdBookBorrow, {
                ReturnDate: new Date()
            })

            let pastWeeks = moment().diff(moment(lastBookBorrow.ExpectedReturnDate), "weeks")

            if (pastWeeks >= this.lateTolerance) {
                await Biblioteca_LateFines_model.create({
                    IdBookBorrow: lastBookBorrow.IdBook,
                    FineValue: pastWeeks * this.finePerWeek
                })
            }

            return { msg: "Sucesso!" }
        })
    }
}