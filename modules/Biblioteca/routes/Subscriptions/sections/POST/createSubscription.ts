import { KnexConnection } from "root/Utils/Connections/Knex/KnexConnection";
import { SubscriptionTypes } from "../types";
import { class_Base_User_model } from "root/modules/Base/routes/Users/Users.model";
import { class_Biblioteca_Subscriptions_model } from "../../Subscriptions.model";
import moment from "moment";

export class CreateSubscription {
    public run(data: SubscriptionTypes.RecordData) {
        return KnexConnection.transaction(async (tx) => {
            const Base_User_model = new class_Base_User_model(tx)
            const Biblioteca_Subscriptions_model = new class_Biblioteca_Subscriptions_model(tx)

            let [{ IdUser }] = await Base_User_model.create({
                Name: data.Name,
                Cellphone: data.Cellphone,
            }).returning("*")

            await Biblioteca_Subscriptions_model.create({
                IdUser: IdUser,
                ExpirationDate: moment().startOf("day").add(3, "month").toDate(),
            })

            return { msg: "sucesso!" }
        })
    }
}