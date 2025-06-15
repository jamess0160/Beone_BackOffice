import { BaseSection } from "bti_framework/utils/base/BaseSection";
import MovimentacaoController from "../config.controller";
import { Biblioteca_BookBorrows_Connections } from "bti_framework/modules/Biblioteca/connections/BookBorrows.connection";
import { utils } from "bti_framework/utils/Utils/Utils";
import { EmprestimoTypes } from "./types";

export class SearchBookBorrow extends BaseSection<MovimentacaoController> {
    public async run() {
        try {

            let model = this.instance.getModel("form")

            let Action = model.getProperty("/Action") as EmprestimoTypes.Formdata['Action']

            if (Action !== "devolution") {
                return
            }

            this.instance.busy = true

            let Idbook = model.getProperty("/IdBook") as EmprestimoTypes.Formdata['IdBook']

            let lastBookBorrow = await Biblioteca_BookBorrows_Connections.getLastFromBook(Number(Idbook))

            model.setProperty("/IdSubscription", lastBookBorrow.IdSubscription)

        } catch (error) {
            utils.HandleError.run(error, "Ocorreu um erro ao buscar os dados do livro")
        } finally {
            this.instance.busy = false
        }
    }
}