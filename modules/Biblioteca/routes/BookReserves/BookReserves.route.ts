import express from "express"
import { Biblioteca_BookReserves_controller } from "./BookReserves.controller"
import { AsyncHandler } from "root/Utils/AsyncHandler"
import { Biblioteca_BookReserves_schema } from "./BookReserves.schema"

export const Biblioteca_BookReserves_route = express()

Biblioteca_BookReserves_route.post("/Biblioteca/BookReserves", Biblioteca_BookReserves_schema.create, AsyncHandler(Biblioteca_BookReserves_controller.create))

Biblioteca_BookReserves_route.put("/Biblioteca/BookReserves/cancel", Biblioteca_BookReserves_schema.cancel, AsyncHandler(Biblioteca_BookReserves_controller.cancel))

Biblioteca_BookReserves_route.post("/Biblioteca/BookReserves/report", Biblioteca_BookReserves_schema.getReport, AsyncHandler(Biblioteca_BookReserves_controller.getReport))