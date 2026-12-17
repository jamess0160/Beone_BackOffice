import { BaseSection } from "bti_framework/utils/base/BaseSection";
import { utils } from "bti_framework/utils/Utils/Utils";
import MessageBox from "sap/m/MessageBox";
import { Cantina_SalesAppointments_Connection } from "bti_framework/modules/Cantina/connections/SalesAppointments.connection";
import MessageToast from "sap/m/MessageToast";
import { GetEditData } from "./getEditData";
import RelatorioController from "../../../config.controller";

export class EditRow extends BaseSection<RelatorioController> {

    private readonly GetEditData = new GetEditData(this.instance)

    public async run() {
        try {
            this.instance.busy = true

            if (!this.instance.selectedRow) {
                MessageBox.warning("Selecione uma linha para continuar!")
                return
            }

            let data = await this.GetEditData.run(this.instance.selectedRow)

            if (!data) {
                return
            }

            data.StockItems = data.StockItems.filter((item) => item.Quantity > 0)

            await Cantina_SalesAppointments_Connection.update(this.instance.selectedRow.IdSalesAppointment, data)

            MessageToast.show("Registro atualizado com sucesso!")

            this.instance.search()

        } catch (error) {
            utils.HandleError.run(error, "Ocorreu um erro ao editar o registro!")
        } finally {
            this.instance.busy = false
        }
    }
}