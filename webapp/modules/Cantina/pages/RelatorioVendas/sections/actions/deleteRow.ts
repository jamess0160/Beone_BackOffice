import { BaseSection } from "bti_framework/utils/base/BaseSection";
import RelatorioEmprestimosController from "../../config.controller";
import MessageBox from "sap/m/MessageBox";
import { utils } from "bti_framework/utils/Utils/Utils";
import { Cantina_SalesAppointments_Connection } from "bti_framework/modules/Cantina/connections/SalesAppointments.connection";
import MessageToast from "sap/m/MessageToast";

export class DeleteRow extends BaseSection<RelatorioEmprestimosController> {
    public async run() {
        try {
            this.instance.busy = true

            if (!this.instance.selectedRow) {
                MessageBox.warning("Selecione uma linha para continuar!")
                return
            }

            let result = await utils.asyncMessageBox("confirm", "Deseja mesmo deletar esse registro?")

            if (result !== "OK") {
                return
            }

            await Cantina_SalesAppointments_Connection.delete(this.instance.selectedRow.IdSalesAppointment)

            MessageToast.show("Registro deletado com sucesso!")

            this.instance.search()

        } catch (error) {
            utils.HandleError.run(error, "Ocorreu um erro ao editar o registro!")
        } finally {
            this.instance.busy = false
        }
    }
}