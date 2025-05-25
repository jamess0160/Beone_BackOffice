import { Base_User_model } from "root/modules/_Base/routes/Users/Users.model";
import { Biblioteca_Subscriptions_model } from "../../Subscriptions.model";
import { SubscriptionTypes } from "../types";

export class UpdateSubscription {
    public async run(IdSubscription: number, data: SubscriptionTypes.RecordData) {
        let subscription = await Biblioteca_Subscriptions_model.getUnique(IdSubscription).joinActives({
            Users: { selfPath: "IdUser", type: "single" }
        })

        if (!subscription) {
            throw new Error(`A inscrição #${IdSubscription} não existe`)
        }

        if (!subscription.Users) {
            throw new Error(`A inscrição #${IdSubscription} não possui um usuário`)
        }

        await Base_User_model.update(subscription.Users.IdUser, {
            Name: data.Name,
            Cellphone: data.Cellphone,
        })
    }
}