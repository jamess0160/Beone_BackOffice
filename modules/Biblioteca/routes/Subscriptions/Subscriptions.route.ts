import express from "express"
import { Biblioteca_Subscriptions_controller } from "./Subscriptions.controller"
import { AsyncHandler } from "root/Utils/AsyncHandler"
import { Biblioteca_Subscriptions_schema } from "./Subscriptions.schema"

export const Biblioteca_Subscriptions_route = express()

Biblioteca_Subscriptions_route.post("/Biblioteca/Subscriptions", Biblioteca_Subscriptions_schema.create, AsyncHandler(Biblioteca_Subscriptions_controller.create))