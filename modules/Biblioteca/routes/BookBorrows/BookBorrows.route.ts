import express from "express"
import { Biblioteca_BookBorrows_controller } from "./BookBorrows.controller"
import { AsyncHandler } from "root/Utils/AsyncHandler"
import { Biblioteca_BookBorrows_schema } from "./BookBorrows.schema"

export const Biblioteca_BookBorrows_route = express()

Biblioteca_BookBorrows_route.get("/Biblioteca/BookBorrows/last/IdBook=:IdBook", Biblioteca_BookBorrows_schema.getLastFromBook, AsyncHandler(Biblioteca_BookBorrows_controller.getLastFromBook))

Biblioteca_BookBorrows_route.post("/Biblioteca/BookBorrows/report", Biblioteca_BookBorrows_schema.getReport, AsyncHandler(Biblioteca_BookBorrows_controller.getReport))

Biblioteca_BookBorrows_route.post("/Biblioteca/BookBorrows", Biblioteca_BookBorrows_schema.create, AsyncHandler(Biblioteca_BookBorrows_controller.create))

Biblioteca_BookBorrows_route.put("/Biblioteca/BookBorrows/return/IdBook=:IdBook", Biblioteca_BookBorrows_schema.update, AsyncHandler(Biblioteca_BookBorrows_controller.returnBook))