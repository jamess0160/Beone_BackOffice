import { CantinaTypes } from "../types";
import { RelatorioVendasTypes } from "../pages/RelatorioVendas/sections/type";

class Connection {

    public async getReport(body: ReportPayload) {
        let { data } = await axios.post<{ reportData: RelatorioVendasTypes.SalesAppointments[], overviewReport: RelatorioVendasTypes.OverViewReport[] }>("/Cantina/SalesAppointments/Reports", body)
        return data
    }

    public async create(body: CantinaTypes.CreateSalesAppointment) {
        let { data } = await axios.post("/Cantina/SalesAppointments", body)
        return data
    }

    public async update(IdSalesAppointment: number, body: CantinaTypes.CreateSalesAppointment) {
        let { data } = await axios.put(`/Cantina/SalesAppointments/IdSalesAppointment=${IdSalesAppointment}`, body)
        return data
    }

    public async delete(IdSalesAppointment: number) {
        let { data } = await axios.delete(`/Cantina/SalesAppointments/IdSalesAppointment=${IdSalesAppointment}`)
        return data
    }
}

export const Cantina_SalesAppointments_Connection = new Connection()

interface ReportPayload {
    StartDate: string
    EndDate: string
    PaymentMethods?: string[]
    StockItems?: number[]
}