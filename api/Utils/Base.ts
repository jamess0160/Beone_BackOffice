import { Knex } from "knex"
import { KnexConnection } from "./Connections/Knex/KnexConnection"

export abstract class BaseModel {

    protected readonly KnexConnection: Knex

    constructor(conn = KnexConnection) {
        this.KnexConnection = conn
    }
}

export abstract class BaseSection<T> {
    instace: T

    constructor(instance: T) {
        this.instace = instance
    }
}

export type MaybeArray<T> = T | T[]