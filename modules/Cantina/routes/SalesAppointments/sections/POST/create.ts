import { CantinaTypes } from "root/modules/Cantina/types";
import { class_Cantina_SalesAppointments_model } from "../../SalesAppointments.model";
import { messageController } from "root/modules/Base/routes/Utils/sections/MessageController";
import { APIError } from "root/Utils/Logs";
import { KnexConnectionType } from "root/Utils/Connections/Knex/KnexConnection";
import { Utils } from "root/Utils/Utils/Utils";
import { class_Cantina_StockConsumptions_model } from "../../../StockConsumptions/StockConsumptions.model";
import { class_Cantina_StockItems_model } from "../../../StockItems/StockItems.model";

export class CreateSalesAppointments {

    private readonly Cantina_SalesAppointments_model: class_Cantina_SalesAppointments_model
    private readonly Cantina_StockConsumptions_model: class_Cantina_StockConsumptions_model
    private readonly Cantina_StockItems_model: class_Cantina_StockItems_model

    constructor(tx: KnexConnectionType) {
        this.Cantina_SalesAppointments_model = new class_Cantina_SalesAppointments_model(tx)
        this.Cantina_StockConsumptions_model = new class_Cantina_StockConsumptions_model(tx)
        this.Cantina_StockItems_model = new class_Cantina_StockItems_model(tx)
    }

    public async run(data: CantinaTypes.CreateSalesAppointment, IdUser: number, MessageKey: string) {

        await this.checkDebts(data, MessageKey)

        let [saleAppointment] = await this.Cantina_SalesAppointments_model.create({
            IdUser: IdUser,
            ClientName: data.ClientName,
            AmountCharged: data.AmountCharged,
            PaymentMethod: data.PaymentMethod,
            Observation: data.Observation,
        })

        await this.createStockConsumption(data.StockItems, saleAppointment.IdSalesAppointment)
    }

    private async checkDebts(data: CantinaTypes.CreateSalesAppointment, MessageKey: string) {
        let openDebts = await this.Cantina_SalesAppointments_model.getByPaymentMethod(CantinaTypes.PaymentMethods.Divida)

        let clientDebts = openDebts.filter((item) => item.ClientName.toLowerCase().trim() === data.ClientName.toLowerCase().trim())

        if (clientDebts.length === 0) {
            return
        }

        let msg = "Este usuário possui os seguintes débitos em aberto:"

        clientDebts.forEach((item) => {
            msg += `\n`
            msg += `\nData: ${new Date(item.CreatedDate).toLocaleString("pt-br")}`
            msg += `\nValor: ${Utils.formatters.priceFormatter(item.AmountCharged)}`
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

        let PaymentMethod = await messageController.sendMessage("Qual será o metodo de pagamento?", ["Pix", "Dinheiro"], MessageKey, "default")

        for await (let item of clientDebts) {
            await this.Cantina_SalesAppointments_model.update(item.IdSalesAppointment, { PaymentMethod })
        }
    }

    private async createStockConsumption(StockItems: CantinaTypes.StockItems[], IdSalesAppointment: number) {
        for await (let item of StockItems) {

            let stockItem = await this.Cantina_StockItems_model.getUnique(item.IdStockItem).joinActives({
                StockConsumptions: { selfPath: "IdStockItem", type: "multi" }
            })

            if (!stockItem) {
                throw new APIError({
                    msg: `Item #${item.IdStockItem} não encontrado no estoque, atualize a página e tente novamente`,
                    status: 406,
                })
            }

            let consumedQuantity = stockItem.StockConsumptions.reduce((old, item) => old + item.Quantity, 0)

            if (consumedQuantity === 0) {
                throw new APIError({
                    msg: `O item "${stockItem.Description}" não possui quantidade em estoque`,
                    status: 406,
                })
            }

            if (consumedQuantity + item.Quantity > stockItem.TotalQuantity) {
                throw new APIError({
                    msg: `O item "${stockItem.Description}" não possui a quantidade requisitada em estoque, possui apenas ${stockItem.TotalQuantity - consumedQuantity} unidade(s)`,
                    status: 406,
                })
            }

            await this.Cantina_StockConsumptions_model.create({
                IdSalesAppointment: IdSalesAppointment,
                IdStockItem: item.IdStockItem,
                Quantity: item.Quantity
            })

            if (consumedQuantity + item.Quantity === 0) {
                await this.Cantina_StockItems_model.update(item.IdStockItem, {
                    ExpirationDate: new Date(),
                })
            }
        }
    }
}