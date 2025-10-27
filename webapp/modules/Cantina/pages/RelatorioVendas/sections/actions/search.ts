import { BaseSection } from "bti_framework/utils/base/BaseSection";
import RelatorioEmprestimosController from "../../config.controller";
import { utils } from "bti_framework/utils/Utils/Utils";
import { RelatorioVendasTypes } from "../type";
import MessageBox from "sap/m/MessageBox";
import moment from "moment";
import { Cantina_SalesAppointments_Connection } from "bti_framework/modules/Cantina/connections/SalesAppointments.connection";
import { CantinaTypes } from "bti_framework/modules/Cantina/types";

export class Search extends BaseSection<RelatorioEmprestimosController> {
    public async run() {
        try {
            this.instance.busy = true

            let formData = this.instance.getModel("form").getData() as RelatorioVendasTypes.FormData

            if (this.isFormValid(formData) === false) {
                return
            }

            let data = await Cantina_SalesAppointments_Connection.getReport({
                StartDate: formData.startDate,
                EndDate: formData.endDate,
                PaymentMethod: formData.PaymentMethod,
            })

            this.updateTiles(data)

            this.instance.getModel("salesTable").setData(data)
            this.clearSelection()

        } catch (error) {
            utils.HandleError.run(error, "Ocorreu um erro ao carregar o relatório de apontamentos!")
        } finally {
            this.instance.busy = false
        }
    }

    private isFormValid(data: RelatorioVendasTypes.FormData) {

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

    private updateTiles(data: RelatorioVendasTypes.SalesAppointments[]) {
        let groupedValues = data.reduce<Record<string, number>>((old, item) => {

            if (!old[item.PaymentMethod]) {
                old[item.PaymentMethod] = 0
            }

            old[item.PaymentMethod] += item.AmountCharged
            old["Total"] += item.AmountCharged

            return old
        }, { Total: 0 })

        let tiles = [...Object.keys(CantinaTypes.PaymentMethods), "Total"]

        tiles.forEach((key) => {
            this.instance.getModel("page").setProperty(`/${key}`, groupedValues[key] || 0)
        })
    }

    private clearSelection() {
        this.instance.getModel("page").setProperty("/SelectedRow", undefined)
        this.instance.getModel("itemsTable").setData([])
        this.instance.salesTable.getTable().clearSelection()
    }
}