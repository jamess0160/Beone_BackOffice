import { BaseSection } from "bti_framework/utils/base/BaseSection";
import RelatorioReservasController from "../../config.controller";
import { utils } from "bti_framework/utils/Utils/Utils";
import { RelatorioReservasTypes } from "../type";
import MessageBox from "sap/m/MessageBox";
import moment from "moment";
import { Biblioteca_BookReserves_Connections } from "bti_framework/modules/Biblioteca/connections/BookReserves.connection";

export class Search extends BaseSection<RelatorioReservasController> {
    public async run() {
        try {
            this.instance.busy = true

            let formData = this.instance.getModel("form").getData() as RelatorioReservasTypes.FormData

            if (this.isFormValid(formData) === false) {
                return
            }

            let data = await Biblioteca_BookReserves_Connections.getReport({
                startDate: formData.startDate,
                endDate: formData.endDate,
                IdsBooks: formData.IdsBooks?.map(Number),
                IdsSubscriptions: formData.IdsSubscriptions?.map(Number),
            })

            this.instance.getModel("table").setData(data)

        } catch (error) {
            utils.HandleError.run(error, "Ocorreu um erro ao carregar o relatório de reservas!")
        } finally {
            this.instance.busy = false
        }
    }

    private isFormValid(data: RelatorioReservasTypes.FormData) {

        if (!data.startDate || !data.endDate) {
            MessageBox.warning("Preencha os campos de data para continuar!")
            return false
        }

        if (data.dataRange) {
            return true
        }

        if (moment(data.startDate, "DD/MM/YYYY").diff(moment(data.endDate, "DD/MM/YYYY"), "days") > 0) {
            MessageBox.warning("A data inicial não pode ser maior do que a data final!")
            return false
        }

        return true
    }
}