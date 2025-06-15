import express from "express"
import { Biblioteca_LateFines_controller } from "./LateFines.controller"
import { AsyncHandler } from "root/Utils/AsyncHandler"
import { Biblioteca_LateFines_schema } from "./LateFines.schema"

export const Biblioteca_LateFines_route = express()

Biblioteca_LateFines_route.post("/Biblioteca/LateFines/report", Biblioteca_LateFines_schema.getReport, AsyncHandler(Biblioteca_LateFines_controller.getReport))

Biblioteca_LateFines_route.put("/Biblioteca/LateFines/pay", Biblioteca_LateFines_schema.payFine, AsyncHandler(Biblioteca_LateFines_controller.payFine))