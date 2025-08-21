import express from "express"
import { Cantina_SalesAppointments_controller } from "./SalesAppointments.controller"
import { AsyncHandler } from "root/Utils/AsyncHandler"
import { Cantina_SalesAppointments_schema } from "./SalesAppointments.schema"

export const Cantina_SalesAppointments_route = express()

Cantina_SalesAppointments_route.post("/Cantina/SalesAppointments/Reports", Cantina_SalesAppointments_schema.getReports, AsyncHandler(Cantina_SalesAppointments_controller.getReports))

Cantina_SalesAppointments_route.post("/Cantina/SalesAppointments", Cantina_SalesAppointments_schema.create, AsyncHandler(Cantina_SalesAppointments_controller.create))