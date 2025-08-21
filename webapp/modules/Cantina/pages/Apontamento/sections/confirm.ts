import { BaseSection } from "bti_framework/utils/base/BaseSection";
import ApontamentoController from "../config.controller";
import { utils } from "bti_framework/utils/Utils/Utils";
import { ApontamentoNamespace } from "./types";
import MessageBox from "sap/m/MessageBox";
import { Cantina_SalesAppointments_Connection } from "bti_framework/modules/Cantina/connections/SalesAppointments.connection";
import MessageToast from "sap/m/MessageToast";

export class Confirm extends BaseSection<ApontamentoController> {
    public async run() {
        try {
            this.instance.busy = true

            let form = this.instance.getModel("form").getData() as ApontamentoNamespace.FormData

            if (this.isFormValid(form) === false) {
                MessageBox.warning("Por favor, preencha todos os campos para continuar!")
                return
            }

            await Cantina_SalesAppointments_Connection.create(form)

            MessageToast.show("Apontamento criado com sucesso!")

            this.instance.getModel("form").setData({})

        } catch (error) {
            utils.HandleError.run(error, "Ocorreu um erro ao enviar o apontamento!")
        } finally {
            this.instance.busy = false
        }
    }

    private isFormValid(form: ApontamentoNamespace.FormData) {

        if (!form.ClientName) {
            return false
        }

        if (!form.AmountCharged) {
            return false
        }

        if (!form.AdicionalItems) {
            return false
        }

        if (!form.PaymentMethod) {
            return false
        }

        return true
    }
}