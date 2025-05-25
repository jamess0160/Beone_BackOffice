import express from "express"
import { Biblioteca_Subscriptions_controller } from "./Subscriptions.controller"
import { AsyncHandler } from "root/Utils/AsyncHandler"
import { Biblioteca_Subscriptions_schema } from "./Subscriptions.schema"

export const Biblioteca_Subscriptions_route = express()

Biblioteca_Subscriptions_route.get("/Biblioteca/Subscriptions/all/active", Biblioteca_Subscriptions_schema.getAllActive, AsyncHandler(Biblioteca_Subscriptions_controller.getAllActive))

Biblioteca_Subscriptions_route.post("/Biblioteca/Subscriptions", Biblioteca_Subscriptions_schema.create, AsyncHandler(Biblioteca_Subscriptions_controller.create))

Biblioteca_Subscriptions_route.put("/Biblioteca/Subscriptions/IdSubscription=:IdSubscription", Biblioteca_Subscriptions_schema.update, AsyncHandler(Biblioteca_Subscriptions_controller.update))

Biblioteca_Subscriptions_route.delete("/Biblioteca/Subscriptions/IdSubscription=:IdSubscription", Biblioteca_Subscriptions_schema.delete, AsyncHandler(Biblioteca_Subscriptions_controller.delete))