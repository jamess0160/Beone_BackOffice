import { Database } from "bti_framework/utils/Database";
import { ApontamentoNamespace } from "../pages/Apontamento/sections/types";

class Connection {

    public async getReport(body: ReportPayload) {
        let { data } = await axios.post<Database.SalesAppointments[]>("/Cantina/SalesAppointments/Reports", body)
        return data
    }

    public async create(body: ApontamentoNamespace.FormData) {
        let { data } = await axios.post("/Cantina/SalesAppointments", body)
        return data
    }
}

export const Cantina_SalesAppointments_Connection = new Connection()

interface ReportPayload {
    StartDate: string
    EndDate: string
    PaymentMethod?: string
}