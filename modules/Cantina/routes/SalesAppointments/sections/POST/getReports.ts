import { CantinaTypes } from "root/modules/Cantina/types";
import { Cantina_SalesAppointments_model } from "../../SalesAppointments.model";
import moment from "moment";
import { Database } from "root/Utils/Database";
import { Utils } from "root/Utils/Utils/Utils";

export class GetSalesAppointmentsReport {
    public async run(body: CantinaTypes.ReportPayload) {

        let data = await this.fetchData(body)

        return {
            overviewReport: this.generateOverviewReport(data),
            reportData: this.generateReport(data),
        }
    }

    private async fetchData(body: CantinaTypes.ReportPayload) {
        let startDate = moment(body.StartDate, "DD/MM/YYYY").startOf("day").toDate()
        let endDate = moment(body.EndDate, "DD/MM/YYYY").endOf("day").toDate()

        let query = Cantina_SalesAppointments_model.getBydate(startDate, endDate)

        if (body.PaymentMethods && body.PaymentMethods.length > 0) {
            query.whereIn("PaymentMethod", body.PaymentMethods)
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

        if (!body.StockFilter || body.StockFilter.length === 0) {
            return result
        }

        return result.filter((item) => {

            item.StockConsumptions = item.StockConsumptions.filter((item) => {
                return body.StockFilter?.some((filter) => {
                    return item.StockItems?.Description.toLowerCase().includes(filter)
                })
            })

            return item.StockConsumptions.length !== 0
        })
    }

    private generateOverviewReport(data: FechedData[]) {

        let stockConsumptions = data.flatMap((item) => item.StockConsumptions)

        let groupedData = Utils.generateDictionary(stockConsumptions, (item) => item.StockItems?.Description || "-")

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

    private generateReport(data: FechedData[]) {
        return data.map<ReportData>((item) => {
            return {
                IdSalesAppointment: item.IdSalesAppointment,
                UserName: item.Users?.Name || "-",
                TotalValue: item.StockConsumptions.reduce((old, item) => old + item.SaleValue, 0),
                PaymentMethod: item.PaymentMethod,
                ClientName: item.ClientName,
                ClientCellphone: item.ClientCellphone,
                Observation: item.Observation,
                StockConsumptions: item.StockConsumptions,
                CreatedDate: item.CreatedDate.toString(),
            }
        })
    }
}

interface StockConsumptions extends Database.StockConsumptions {
    StockItems: Database.StockItems | undefined
}

interface FechedData extends Database.SalesAppointments {
    Users: Database.Users | undefined
    StockConsumptions: StockConsumptions[]
}

interface ReportData {
    IdSalesAppointment: number
    UserName: string
    TotalValue: number
    PaymentMethod: string
    ClientName: string
    ClientCellphone: string
    Observation: string
    CreatedDate: string
    StockConsumptions: StockConsumptions[]
}

interface OverViewReport {
    StockItem: string
    SelledQuantity: number
    SalesQuantity: number
    TotalRevenue: number
    TotalProfit: number
}