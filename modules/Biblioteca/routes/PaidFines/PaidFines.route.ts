import express from "express"
import { Biblioteca_PaidFines_controller } from "./PaidFines.controller"
import { AsyncHandler } from "root/Utils/AsyncHandler"
import { Biblioteca_PaidFines_schema } from "./PaidFines.schema"

export const Biblioteca_PaidFines_route = express()

Biblioteca_PaidFines_route.get("/Biblioteca/PaidFines/all/unpaid", Biblioteca_PaidFines_schema.getAllUnpaid, AsyncHandler(Biblioteca_PaidFines_controller.getAllUnpaid))

Biblioteca_PaidFines_route.post("/Biblioteca/PaidFines", Biblioteca_PaidFines_schema.create, AsyncHandler(Biblioteca_PaidFines_controller.create))

Biblioteca_PaidFines_route.put("/Biblioteca/PaidFines/IdPaidFine=:IdPaidFine", Biblioteca_PaidFines_schema.update, AsyncHandler(Biblioteca_PaidFines_controller.update))