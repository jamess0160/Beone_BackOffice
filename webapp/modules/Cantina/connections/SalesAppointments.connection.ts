import { Database } from "bti_framework/utils/Database";
import { CantinaNamespace } from "../types";

class Connection {

    public async getReport(body: ReportPayload) {
        let { data } = await axios.post<Database.SalesAppointments[]>("/Cantina/SalesAppointments/Reports", body)
        return data
    }

    public async create(body: CantinaNamespace.CreateSalesAppointment) {
        let { data } = await axios.post("/Cantina/SalesAppointments", body)
        return data
    }

    public async update(IdSalesAppointment: number, body: CantinaNamespace.CreateSalesAppointment) {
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
    PaymentMethod?: string
}