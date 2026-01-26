import { CantinaTypes } from "root/modules/Cantina/types";
import { Cantina_SalesAppointments_model } from "../../SalesAppointments.model";
import moment from "moment";
import { Database } from "root/Utils/Database";

export class GetSalesAppointmentsReport {
    public async run(data: CantinaTypes.ReportPayload) {

        let reportData = await this.fetchData(data)

        return {
            reportData,
            overviewReport: this.generateOverviewReport(reportData)
        }
    }

    private async fetchData(data: CantinaTypes.ReportPayload) {
        let startDate = moment(data.StartDate, "DD/MM/YYYY").startOf("day").toDate()
        let endDate = moment(data.EndDate, "DD/MM/YYYY").endOf("day").toDate()

        let query = Cantina_SalesAppointments_model.getBydate(startDate, endDate)

        if (data.PaymentMethods && data.PaymentMethods.length > 0) {
            query.whereIn("PaymentMethod", data.PaymentMethods)
        }

        let result = await query.joinActives({
            StockConsumptions: {
                selfPath: "IdSalesAppointment",
                type: "multi",
                append(knex) {
                    return knex.joinActives({
                        StockItems: { selfPath: "IdStockItem", type: "single" }
                    })
                },
            },
            Users: {
                selfPath: "IdUser",
                type: "single"
            }
        })

        if (!data.StockItems || data.StockItems.length === 0) {
            return result
        }

        return result.filter((item) => {

            item.StockConsumptions = item.StockConsumptions.filter((item) => {
                return data.StockItems?.includes(item.IdStockItem)
            })

            return item.StockConsumptions.length !== 0
        })
    }

    private generateOverviewReport(reportData: ReportData[]) {

        let stockConsumptions = reportData.flatMap((item) => item.StockConsumptions)

        let groupedData = Object.groupBy(stockConsumptions, (item) => item.StockItems?.Description || "-")

        return Object.keys(groupedData).map<OverViewReport>((stockItem) => {

            let data = groupedData[stockItem] || []

            let quantitys = data.reduce((old, item) => {

                old.SalesQuantity++
                old.SelledQuantity += item.Quantity
                old.TotalRevenue += item.Quantity * (item.StockItems?.UnitySalesValue || 0)
                old.TotalCost += item.Quantity * (item.StockItems?.UnityCost || 0)

                return old
            }, {
                SelledQuantity: 0,
                SalesQuantity: 0,
                TotalRevenue: 0,
                TotalCost: 0,
            })

            return {
                StockItem: stockItem,
                SelledQuantity: quantitys.SelledQuantity,
                SalesQuantity: quantitys.SalesQuantity,
                TotalRevenue: quantitys.TotalRevenue,
                TotalProfit: quantitys.TotalRevenue - quantitys.TotalCost,
            }
        })
    }
}

interface StockConsumptions extends Database.StockConsumptions {
    StockItems: Database.StockItems | undefined
}

interface ReportData extends Database.SalesAppointments {
    StockConsumptions: StockConsumptions[]
}

interface OverViewReport {
    StockItem: string
    SelledQuantity: number
    SalesQuantity: number
    TotalRevenue: number
    TotalProfit: number
}