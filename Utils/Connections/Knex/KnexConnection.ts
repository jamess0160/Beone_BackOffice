import { Database } from "root/Utils/Database"
import { appKnex } from "./AppKnex"

export const KnexConnection = appKnex({
    client: process.env.DB_CLIENT,
    connection: {
        host: process.env.DB_HOST,
        user: process.env.DB_LOGIN,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_SCHEMA,
        port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : undefined
    },
})

export type KnexConnectionType = typeof KnexConnection

export interface DBTypes {
    Users: Database.Users
    UserGroups: Database.UserGroups
    UsersXUserGroups: Database.UsersXUserGroups
    Subscriptions: Database.Subscriptions
    Categories: Database.Categories
    Authors: Database.Authors
    Books: Database.Books
    BookBorrows: Database.BookBorrows
    BookReserves: Database.BookReserves
    LateFines: Database.LateFines
    SalesAppointments: Database.SalesAppointments
    StockItems: Database.StockItems
    StockConsumptions: Database.StockConsumptions
}