import express from "express"
import { Biblioteca_Books_controller } from "./Books.controller"
import { AsyncHandler } from "root/Utils/AsyncHandler"
import { Biblioteca_Books_schema } from "./Books.schema"

export const Biblioteca_Books_route = express()

Biblioteca_Books_route.get("/Biblioteca/Books/all/active", Biblioteca_Books_schema.getAll, AsyncHandler(Biblioteca_Books_controller.getAllActive))

Biblioteca_Books_route.get("/Biblioteca/Books/search", Biblioteca_Books_schema.searchBooks, AsyncHandler(Biblioteca_Books_controller.searchBooks))

Biblioteca_Books_route.get("/Biblioteca/Books/register", Biblioteca_Books_schema.getAll, AsyncHandler(Biblioteca_Books_controller.getAllRegister))

Biblioteca_Books_route.post("/Biblioteca/Books", Biblioteca_Books_schema.create, AsyncHandler(Biblioteca_Books_controller.create))

Biblioteca_Books_route.put("/Biblioteca/Books/IdBook=:IdBook", Biblioteca_Books_schema.update, AsyncHandler(Biblioteca_Books_controller.update))

Biblioteca_Books_route.delete("/Biblioteca/Books/IdBook=:IdBook", Biblioteca_Books_schema.remove, AsyncHandler(Biblioteca_Books_controller.delete))