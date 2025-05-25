import { KnexConnection } from "root/Utils/Connections/Knex/KnexConnection"
import { class_Biblioteca_Subscriptions_model } from "../../Subscriptions.model"
import { class_Base_User_model } from "root/modules/_Base/routes/Users/Users.model"

export class DeleteSubscription {
    public async run(IdSubscription: number) {
        return KnexConnection.transaction(async (tx) => {
            const Base_User_model = new class_Base_User_model(tx)
            const Biblioteca_Subscriptions_model = new class_Biblioteca_Subscriptions_model(tx)

            let subscription = await Biblioteca_Subscriptions_model.getUnique(IdSubscription).joinActives({
                Users: { selfPath: "IdUser", type: "single" }
            })

            if (!subscription) {
                throw new Error(`A inscrição #${IdSubscription} não existe`)
            }

            if (!subscription.Users) {
                throw new Error(`A inscrição #${IdSubscription} não possui um usuário`)
            }

            await Base_User_model.delete(subscription.Users.IdUser)

            return { msg: "sucesso!" }
        })
    }
}