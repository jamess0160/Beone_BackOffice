import { CantinaNamespace } from "root/modules/Cantina/types";
import { class_Cantina_SalesAppointments_model } from "../../SalesAppointments.model";
import { class_Cantina_StockConsumptions_model } from "../../../StockConsumptions/StockConsumptions.model";
import { KnexConnectionType } from "root/Utils/Connections/Knex/KnexConnection";

export class UpdateSalesAppointments {

    private readonly Cantina_SalesAppointments_model: class_Cantina_SalesAppointments_model
    private readonly Cantina_StockConsumptions_model: class_Cantina_StockConsumptions_model

    constructor(tx: KnexConnectionType) {
        this.Cantina_SalesAppointments_model = new class_Cantina_SalesAppointments_model(tx)
        this.Cantina_StockConsumptions_model = new class_Cantina_StockConsumptions_model(tx)
    }

    public async run(IdSalesAppointment: number, data: CantinaNamespace.CreateSalesAppointment) {
        await this.Cantina_SalesAppointments_model.update(IdSalesAppointment, {
            ClientName: data.ClientName,
            AmountCharged: data.AmountCharged,
            PaymentMethod: data.PaymentMethod,
            Observation: data.Observation,
            UpdatedDate: new Date()
        })

        await this.Cantina_StockConsumptions_model.deleteAllFromSalesAppointment(IdSalesAppointment)

        await this.Cantina_StockConsumptions_model.create(data.StockItems.map((item) => {
            return {
                IdSalesAppointment: IdSalesAppointment,
                IdStockItem: item.IdStockItem,
                Quantity: item.Quantity
            }
        }))
    }
}