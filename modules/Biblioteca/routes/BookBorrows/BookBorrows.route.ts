import express from "express"
import { Biblioteca_BookBorrows_controller } from "./BookBorrows.controller"
import { AsyncHandler } from "root/Utils/AsyncHandler"
import { Biblioteca_BookBorrows_schema } from "./BookBorrows.schema"

export const Biblioteca_BookBorrows_route = express()

Biblioteca_BookBorrows_route.get("/Biblioteca/BookBorrows/all/active", Biblioteca_BookBorrows_schema.getAll, AsyncHandler(Biblioteca_BookBorrows_controller.getAllActive))

Biblioteca_BookBorrows_route.post("/Biblioteca/BookBorrows", Biblioteca_BookBorrows_schema.create, AsyncHandler(Biblioteca_BookBorrows_controller.create))

Biblioteca_BookBorrows_route.put("/Biblioteca/BookBorrows/IdBookBorrow=:IdBookBorrow", Biblioteca_BookBorrows_schema.update, AsyncHandler(Biblioteca_BookBorrows_controller.update))

Biblioteca_BookBorrows_route.delete("/Biblioteca/BookBorrows/IdBookBorrow=:IdBookBorrow", Biblioteca_BookBorrows_schema.remove, AsyncHandler(Biblioteca_BookBorrows_controller.delete))