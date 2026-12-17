import { Utils } from "root/Utils/Utils/Utils";
import { Biblioteca_LateFines_model, class_Biblioteca_LateFines_model } from "../../LateFines.model";
import { messageController } from "root/modules/Base/routes/Utils/sections/MessageController";
import { KnexConnection } from "root/Utils/Connections/Knex/KnexConnection";
import { APIError } from "root/Utils/Logs";
import { Database } from "root/Utils/Database";

export class PayFine {
    public async run(IdSubscription: number, MessageKey: string) {
        let subscriptionFines = await this.getSubscriptionFines(IdSubscription)

        let action = await this.getMessageAction(subscriptionFines, MessageKey)

        if (action === "Não") {
            throw new APIError({
                msg: "Operação cancelada!",
                type: "information",
                status: 406,
            })
        }

        return await this.updateFines(subscriptionFines)
    }

    private async getSubscriptionFines(IdSubscription: number) {
        let userFines = await Biblioteca_LateFines_model.getAllUnpaidFromSubscription(IdSubscription)

        if (userFines.length === 0) {
            throw new APIError({
                msg: "Esse membro não possui nenhuma multa pendente!",
                status: 406,
            })
        }

        return userFines
    }

    private getMessageAction(subscriptionFines: Database.LateFines[], MessageKey: string) {
        let sumFines = Utils.formatters.priceFormatter(subscriptionFines.reduce((old, item) => old + item.FineValue, 0))

        let message = `Deseja confirmar o pagamento da multa de ${subscriptionFines.length} livros, no valor de ${sumFines}?`

        return messageController.sendMessage(message, ["Sim", "Não"], MessageKey, "default")
    }

    private updateFines(subscriptionFines: Database.LateFines[]) {
        return KnexConnection.transaction(async (tx) => {

            const Biblioteca_LateFines_model = new class_Biblioteca_LateFines_model(tx)

            for await (let item of subscriptionFines) {
                await Biblioteca_LateFines_model.update(item.IdLateFine, {
                    PaidDate: new Date()
                })
            }

            return { msg: "Sucesso!" }
        })
    }
}