import { CantinaTypes } from "root/modules/Cantina/types";
import { class_Cantina_SalesAppointments_model } from "../../SalesAppointments.model";
import { class_Cantina_StockConsumptions_model } from "../../../StockConsumptions/StockConsumptions.model";
import { KnexConnectionType } from "root/Utils/Connections/Knex/KnexConnection";
import { CreateStockConsumption } from "../utils/createStockConsumption";

export class UpdateSalesAppointments {

    private readonly Cantina_SalesAppointments_model: class_Cantina_SalesAppointments_model
    private readonly Cantina_StockConsumptions_model: class_Cantina_StockConsumptions_model
    private readonly CreateStockConsumption: CreateStockConsumption

    constructor(tx: KnexConnectionType) {
        this.Cantina_SalesAppointments_model = new class_Cantina_SalesAppointments_model(tx)
        this.Cantina_StockConsumptions_model = new class_Cantina_StockConsumptions_model(tx)
        this.CreateStockConsumption = new CreateStockConsumption(tx)
    }

    public async run(IdSalesAppointment: number, data: CantinaTypes.CreateSalesAppointment) {
        await this.Cantina_SalesAppointments_model.update(IdSalesAppointment, {
            ClientName: data.ClientName,
            ClientCellphone: data.ClientCellphone,
            PaymentMethod: data.PaymentMethod,
            Observation: data.Observation,
            UpdatedDate: new Date()
        })

        await this.Cantina_StockConsumptions_model.deleteAllFromSalesAppointment(IdSalesAppointment)

        await this.CreateStockConsumption.run(data.StockItems, IdSalesAppointment)
    }
}