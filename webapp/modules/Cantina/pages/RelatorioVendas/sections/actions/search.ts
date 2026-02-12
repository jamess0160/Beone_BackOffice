import { BaseSection } from "bti_framework/utils/base/BaseSection";
import RelatorioEmprestimosController from "../../config.controller";
import { utils } from "bti_framework/utils/Utils/Utils";
import { RelatorioVendasTypes } from "../type";
import MessageBox from "sap/m/MessageBox";
import moment from "moment";
import { Cantina_SalesAppointments_Connection } from "bti_framework/modules/Cantina/connections/SalesAppointments.connection";
import { CantinaTypes } from "bti_framework/modules/Cantina/types";
import MultiInput from "sap/m/MultiInput";

export class Search extends BaseSection<RelatorioEmprestimosController> {
    public async run() {
        try {
            this.instance.busy = true

            let formData = this.instance.getModel("form").getData() as RelatorioVendasTypes.FormData

            if (this.isFormValid(formData) === false) {
                return
            }

            let stockFilter = this.instance.getById<MultiInput>("stockItem").getTokens().map((item) => item.getText())

            let data = await Cantina_SalesAppointments_Connection.getReport({
                StartDate: formData.startDate,
                EndDate: formData.endDate,
                PaymentMethods: formData.PaymentMethods,
                StockFilter: stockFilter
            })

            this.updateTiles(data.reportData)
            this.updatePayments(data.reportData)

            this.instance.getModel("salesTable").setData(data.reportData)
            this.instance.getModel("overviewTable").setData(data.overviewReport)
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

    private updateTiles(data: RelatorioVendasTypes.ReportData[]) {

        let revenue = data.reduce((old, item) => old + item.TotalValue, 0)

        let totalCost = data.reduce((old, item) => {
            return old + item.StockConsumptions.reduce((old, item) => {
                return old + (item.StockItems.UnityCost * item.Quantity)
            }, 0)
        }, 0)

        let expectedProfit = data.reduce((old, item) => {
            return old + item.StockConsumptions.reduce((old, item) => {
                let saleRevenue = item.StockItems.UnitySalesValue * item.Quantity
                let saleCost = item.StockItems.UnityCost * item.Quantity
                return old + (saleRevenue - saleCost)
            }, 0)
        }, 0)

        this.instance.getModel("page").setProperty("/Revenue", revenue)
        this.instance.getModel("page").setProperty("/Cost", totalCost)
        this.instance.getModel("page").setProperty("/ExpectedProfit", expectedProfit)
        this.instance.getModel("page").setProperty("/RealProfit", revenue - totalCost)
    }

    private updatePayments(data: RelatorioVendasTypes.ReportData[]) {

        const paymentList = Object.keys(CantinaTypes.PaymentMethods)

        let payments = utils.generateDictionary(data, "PaymentMethod")

        this.instance.getModel("payments").setData(paymentList.map((key) => {
            let data = payments[key] || []

            return {
                Method: key,
                Value: data.reduce((old, item) => old + item.TotalValue, 0)
            }
        }))
    }

    private clearSelection() {
        this.instance.getModel("page").setProperty("/SelectedRow", undefined)
        this.instance.getModel("itemsTable").setData([])
        this.instance.salesTable.getTable().clearSelection()
    }
}