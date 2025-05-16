import { BaseModel, MaybeArray } from "root/Utils/Base"
import { Database } from "root/Utils/Database"

export class class_Biblioteca_Subscriptions_model extends BaseModel {

    private readonly BaseQuery = this.KnexConnection.select("*").from<Database.Subscriptions>("Subscriptions").where("Active", 1).orderBy("IdSubscription")

    getAllActive() {
        return this.BaseQuery.clone()
    }

    getUnique(IdSubscription: number) {
        return this.BaseQuery.clone().where("IdSubscription", IdSubscription).first()
    }

    create(records: MaybeArray<Partial<Database.Subscriptions>>) {
        return this.KnexConnection.insert(records).into("Subscriptions")
    }

    update(IdSubscription: number, record: Partial<Database.Subscriptions>) {
        return this.KnexConnection.update(record).from("Subscriptions").where("IdSubscription", IdSubscription)
    }

    delete(IdSubscription: number) {
        return this.KnexConnection.update({ Active: 0 }).from("Subscriptions").where("IdSubscription", IdSubscription)
    }
}

export const Biblioteca_Subscriptions_model = new class_Biblioteca_Subscriptions_model()