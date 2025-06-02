import express from "express"
import { Biblioteca_LateFines_controller } from "./LateFines.controller"
import { AsyncHandler } from "root/Utils/AsyncHandler"
import { Biblioteca_LateFines_schema } from "./LateFines.schema"

export const Biblioteca_LateFines_route = express()

Biblioteca_LateFines_route.get("/Biblioteca/LateFines/all/unpaid", Biblioteca_LateFines_schema.getAllUnpaid, AsyncHandler(Biblioteca_LateFines_controller.getAllUnpaid))

Biblioteca_LateFines_route.post("/Biblioteca/LateFines", Biblioteca_LateFines_schema.create, AsyncHandler(Biblioteca_LateFines_controller.create))

Biblioteca_LateFines_route.put("/Biblioteca/LateFines/IdPaidFine=:IdPaidFine", Biblioteca_LateFines_schema.update, AsyncHandler(Biblioteca_LateFines_controller.update))