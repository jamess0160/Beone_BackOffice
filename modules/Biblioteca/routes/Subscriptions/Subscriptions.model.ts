import { BaseModel, MaybeArray } from "root/Utils/Base"
import { Database } from "root/Utils/Database"

export class class_Biblioteca_Subscriptions_model extends BaseModel {

    private readonly BaseQuery = this.KnexConnection.select("*").from<Database.Subscriptions>("Subscriptions").orderBy("IdSubscription")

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
        record.UpdatedDate = new Date()
        return this.KnexConnection.update(record).from("Subscriptions").where("IdSubscription", IdSubscription)
    }

    delete(IdSubscription: number) {
        return this.KnexConnection.from("Subscriptions").del().where("IdSubscription", IdSubscription)
    }
}

export const Biblioteca_Subscriptions_model = new class_Biblioteca_Subscriptions_model()