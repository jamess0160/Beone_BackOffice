import { BaseModel, MaybeArray } from "root/Utils/Base"
import { Database } from "root/Utils/Database"
import { CantinaNamespace } from "../../types"

export class class_Cantina_SalesAppointments_model extends BaseModel {

    private readonly BaseQuery = this.KnexConnection.select("*").from<Database.SalesAppointments>("SalesAppointments").orderBy("IdSalesAppointment")

    getByPaymentMethod(PaymentMethod: CantinaNamespace.PaymentMethods) {
        return this.BaseQuery.clone().where("PaymentMethod", PaymentMethod)
    }

    getBydate(startDate: Date, endDate: Date) {
        return this.BaseQuery.clone().whereBetween("CreatedDate", [startDate, endDate])
    }

    create(records: MaybeArray<Partial<Database.SalesAppointments>>) {
        return this.KnexConnection.insert(records).into<Database.SalesAppointments>("SalesAppointments").returning("*")
    }

    update(IdSalesAppointment: number, record: Partial<Database.SalesAppointments>) {
        return this.KnexConnection.update(record).from("SalesAppointments").where("IdSalesAppointment", IdSalesAppointment)
    }

    delete(IdSalesAppointment: number) {
        return this.KnexConnection.delete().from("SalesAppointments").where("IdSalesAppointment", IdSalesAppointment)
    }
}

export const Cantina_SalesAppointments_model = new class_Cantina_SalesAppointments_model()