import moment from "moment"
import { messageController } from "root/modules/Base/routes/Utils/sections/MessageController"
import { class_Biblioteca_LateFines_model } from "root/modules/Biblioteca/routes/LateFines/LateFines.model"
import { class_Biblioteca_Subscriptions_model } from "root/modules/Biblioteca/routes/Subscriptions/Subscriptions.model"
import { KnexConnectionType } from "root/Utils/Connections/Knex/KnexConnection"
import { APIError } from "root/Utils/Logs"

export class ValidateSubscription {

    private readonly Biblioteca_LateFines_model: class_Biblioteca_LateFines_model
    private readonly Biblioteca_Subscriptions_model: class_Biblioteca_Subscriptions_model

    constructor(tx: KnexConnectionType) {
        this.Biblioteca_LateFines_model = new class_Biblioteca_LateFines_model(tx)
        this.Biblioteca_Subscriptions_model = new class_Biblioteca_Subscriptions_model(tx)
    }

    public async run(IdSubscription: number, IdOperatorUser: number) {

        let subscription = await this.getSubscription(IdSubscription)

        await this.validateLateFine(IdSubscription)

        if (moment(subscription.ExpirationDate).diff(moment(), "days") < 0) {
            await this.expirationDateMessage(subscription.IdSubscription, IdOperatorUser)
        }
    }

    private async getSubscription(IdSubscription: number) {
        let subscription = await this.Biblioteca_Subscriptions_model.getUnique(IdSubscription)

        if (!subscription) {
            throw new Error(`Inscrição #${IdSubscription} não encontrada!`)
        }

        return subscription
    }

    private async validateLateFine(IdSubscription: number) {
        let unpaidFines = await this.Biblioteca_LateFines_model.getAllUnpaid().joinActives({
            BookBorrows: { selfPath: "IdBookBorrow", type: "single" }
        })

        let currentFine = unpaidFines.find((item) => item.BookBorrows?.IdSubscription === IdSubscription)

        if (currentFine) {
            throw new APIError({
                msg: `Esse membro possui uma multa de atraso de ${currentFine.FineValue.toLocaleString("pt-br", { style: "currency", currency: "BRL" })} faça o recebimento da multa antes de continuar!`,
                status: 406,
            })
        }
    }

    private async expirationDateMessage(IdSubscription: number, IdOperatorUser: number) {
        let result = await messageController.sendMessage("A inscrição desse membro expirou! Deseja fazer a renovação?", ["Sim", "Não"], IdOperatorUser, "default")

        if (result === "Não") {
            throw new APIError({
                msg: "Operação cancelado!",
                type: "information",
                status: 406
            })
        }

        await this.Biblioteca_Subscriptions_model.update(IdSubscription, {
            ExpirationDate: moment().startOf("day").add(3, "month").toDate()
        })
    }
}