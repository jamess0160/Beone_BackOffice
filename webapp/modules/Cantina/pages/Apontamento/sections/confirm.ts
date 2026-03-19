import { BaseSection } from "bti_framework/utils/base/BaseSection";
import ApontamentoController from "../config.controller";
import { utils } from "bti_framework/utils/Utils/Utils";
import MessageBox from "sap/m/MessageBox";
import { Cantina_SalesAppointments_Connection } from "bti_framework/modules/Cantina/connections/SalesAppointments.connection";
import MessageToast from "sap/m/MessageToast";
import { CantinaTypes } from "bti_framework/modules/Cantina/types";

export class Confirm extends BaseSection<ApontamentoController> {
    public async run() {
        try {
            this.instance.busy = true

            let form = this.instance.getModel("form").getData() as CantinaTypes.CreateSalesAppointment

            if (this.isFormValid(form) === false) {
                MessageBox.warning("Por favor, preencha todos os campos para continuar!")
                return
            }

            form.StockItems = form.StockItems.filter((item) => Boolean(item.Quantity))

            await Cantina_SalesAppointments_Connection.create({
                PaymentMethod: form.PaymentMethod,
                Observation: form.Observation,
                StockItems: form.StockItems,
                ClientName: form.ClientName,
                ClientCellphone: form.ClientCellphone,
                CreatedDate: form.CreatedDate,
            })

            MessageToast.show("Apontamento criado com sucesso!")

            this.instance.clearForm(true)

        } catch (error) {
            utils.HandleError.run(error, "Ocorreu um erro ao enviar o apontamento!")
        } finally {
            this.instance.busy = false
        }
    }

    private isFormValid(form: CantinaTypes.CreateSalesAppointment) {

        if (!form.PaymentMethod) {
            return false
        }

        let someItem = form.StockItems.some((item) => item.Quantity > 0)

        if (form.StockItems.length === 0 || !someItem) {
            return false
        }

        if (form.PaymentMethod === CantinaTypes.PaymentMethods.Divida && !form.ClientName) {
            return false
        }

        if (form.PaymentMethod === CantinaTypes.PaymentMethods.Divida && !form.ClientCellphone) {
            return false
        }

        return true
    }
}