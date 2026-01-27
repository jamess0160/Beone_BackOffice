import { CantinaTypes } from "root/modules/Cantina/types";
import { class_Cantina_SalesAppointments_model } from "../../SalesAppointments.model";
import { messageController } from "root/modules/Base/routes/Utils/sections/MessageController";
import { APIError } from "root/Utils/Logs";
import { KnexConnectionType } from "root/Utils/Connections/Knex/KnexConnection";
import { Utils } from "root/Utils/Utils/Utils";
import { CreateStockConsumption } from "../utils/createStockConsumption";
import moment from "moment";

export class CreateSalesAppointments {

    private readonly Cantina_SalesAppointments_model: class_Cantina_SalesAppointments_model
    private readonly CreateStockConsumption: CreateStockConsumption

    constructor(tx: KnexConnectionType) {
        this.Cantina_SalesAppointments_model = new class_Cantina_SalesAppointments_model(tx)
        this.CreateStockConsumption = new CreateStockConsumption(tx)
    }

    public async run(data: CantinaTypes.CreateSalesAppointment, IdUser: number, MessageKey: string) {

        if (data.ClientCellphone) {
            await this.checkDebts(data, MessageKey)
        }

        let [saleAppointment] = await this.Cantina_SalesAppointments_model.create({
            IdUser: IdUser,
            ClientName: data.ClientName,
            ClientCellphone: data.ClientCellphone,
            CreatedDate: data.CreatedDate ? moment(data.CreatedDate, "DD/MM/YYYY").startOf("day").toDate() : undefined,
            PaymentMethod: data.PaymentMethod,
            Observation: data.Observation,
        })

        await this.CreateStockConsumption.run(data.StockItems, saleAppointment.IdSalesAppointment)
    }

    private async checkDebts(data: CantinaTypes.CreateSalesAppointment, MessageKey: string) {
        let openDebts = await this.Cantina_SalesAppointments_model.getByPaymentMethod(CantinaTypes.PaymentMethods.Divida).joinActives({
            StockConsumptions: {
                selfPath: "IdSalesAppointment",
            }
        })

        let clientDebts = openDebts.filter((item) => item.ClientCellphone === data.ClientCellphone)

        if (clientDebts.length === 0) {
            return
        }

        let msg = `${data.ClientName} possui os seguintes débitos em aberto:`


        clientDebts.forEach((item) => {
            let totalValue = item.StockConsumptions.reduce((old, item) => old + item.SaleValue, 0)

            msg += `\n`
            msg += `\nData: ${new Date(item.CreatedDate).toLocaleString("pt-br")}`
            msg += `\nValor: ${Utils.formatters.priceFormatter(totalValue)}`
        })

        msg += "\n\n Deseja confirmar o pagamento dos débitos?"

        let result = await messageController.sendMessage(msg, ["Sim", "Não", "Cancelar"], MessageKey, "default")

        if (result === "Cancelar") {
            throw new APIError({
                msg: "Operação cancelada",
                status: 406,
            })
        }

        if (result === "Não") {
            return
        }

        let PaymentMethod = await messageController.sendMessage<CantinaTypes.PaymentMethods>("Qual será o metodo de pagamento?", [
            CantinaTypes.PaymentMethods.Pix,
            CantinaTypes.PaymentMethods.Dinheiro,
            CantinaTypes.PaymentMethods.Credito,
            CantinaTypes.PaymentMethods.Debito,
        ], MessageKey, "default")

        for await (let item of clientDebts) {
            await this.Cantina_SalesAppointments_model.update(item.IdSalesAppointment, { PaymentMethod })
        }
    }
}