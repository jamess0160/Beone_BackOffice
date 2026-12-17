import { BaseSection } from "bti_framework/utils/base/BaseSection";
import MovimentacaoController from "../config.controller";
import { utils } from "bti_framework/utils/Utils/Utils";
import { EmprestimoTypes } from "./types";
import MessageBox from "sap/m/MessageBox";
import { Biblioteca_BookBorrows_Connections } from "bti_framework/modules/Biblioteca/connections/BookBorrows.connection";
import { Biblioteca_BookReserves_Connections } from "bti_framework/modules/Biblioteca/connections/BookReserves.connection";
import { Biblioteca_LateFines_Connections } from "bti_framework/modules/Biblioteca/connections/LateFines.connection";

export class Confirm extends BaseSection<MovimentacaoController> {

    private readonly actionItems: Record<EmprestimoTypes.Formdata['Action'], string> = {
        borrow: "Livro",
        devolution: "Livro",
        reserve: "Livro",
        cancelReserve: "Reserva",
        finePayment: "Multa"
    }

    private readonly actionMessages: Record<EmprestimoTypes.Formdata['Action'], string> = {
        borrow: "emprestado",
        devolution: "devolvido",
        reserve: "reservado",
        cancelReserve: "cancelada",
        finePayment: "paga"
    }

    private readonly actionRequiredFields: Record<EmprestimoTypes.Formdata['Action'], Array<keyof EmprestimoTypes.Formdata>> = {
        borrow: ["IdBook", "IdSubscription"],
        devolution: ["IdBook"],
        reserve: ["IdBook", "IdSubscription"],
        cancelReserve: ["IdBook", "IdSubscription"],
        finePayment: ["IdSubscription"]
    }

    public async run() {
        try {
            this.instance.busy = true

            let form = this.instance.getModel("form").getData() as EmprestimoTypes.Formdata

            if (this.isFormValid(form) === false) {
                return
            }

            if (form.Action === "borrow") {
                await Biblioteca_BookBorrows_Connections.create({
                    IdBook: Number(form.IdBook),
                    IdSubscription: Number(form.IdSubscription)
                })
            }

            if (form.Action === "devolution") {
                await Biblioteca_BookBorrows_Connections.returnBook(Number(form.IdBook))
            }

            if (form.Action === "reserve") {
                await Biblioteca_BookReserves_Connections.create({
                    IdBook: Number(form.IdBook),
                    IdSubscription: Number(form.IdSubscription)
                })
            }

            if (form.Action === "cancelReserve") {
                let action = await utils.asyncMessageBox("confirm", "Deseja mesmo cancelar a reserva deste livro para este membro?")

                if (action !== "OK") {
                    return
                }

                await Biblioteca_BookReserves_Connections.cancel({
                    IdBook: Number(form.IdBook),
                    IdSubscription: Number(form.IdSubscription)
                })
            }

            if (form.Action === "finePayment") {
                await Biblioteca_LateFines_Connections.payFine(Number(form.IdSubscription))
            }

            let item = this.actionItems[form.Action]
            let message = this.actionMessages[form.Action]

            MessageBox.success(`${item} ${message} com sucesso!`)

            this.instance.getModel("form").setData({})

            await this.instance.LoadCombos.run()

        } catch (error) {
            utils.HandleError.run(error, "Ocorreu um erro ao confirmar")
        } finally {
            this.instance.busy = false
        }
    }

    private isFormValid(form: EmprestimoTypes.Formdata) {
        if (!form.Action) {
            MessageBox.warning("Por favor, preencha o campo de tipo de movimentação para continuar!")
            return false
        }

        let requiredFields = this.actionRequiredFields[form.Action]

        for (let key of requiredFields) {
            if (!form[key]) {
                MessageBox.warning("Por favor, preencha todos os campos para continuar!")
                return false
            }
        }

        return true
    }
}