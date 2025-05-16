import express from "express"
import { Biblioteca_Categories_controller } from "./Categories.controller"
import { AsyncHandler } from "root/Utils/AsyncHandler"
import { Biblioteca_Categories_schema } from "./Categories.schema"

export const Biblioteca_Categories_route = express()

Biblioteca_Categories_route.get("/Biblioteca/Categories/all/active", Biblioteca_Categories_schema.getAll, AsyncHandler(Biblioteca_Categories_controller.getAllActive))

Biblioteca_Categories_route.post("/Biblioteca/Categories", Biblioteca_Categories_schema.create, AsyncHandler(Biblioteca_Categories_controller.create))

Biblioteca_Categories_route.put("/Biblioteca/Categories/IdCategory=:IdCategory", Biblioteca_Categories_schema.update, AsyncHandler(Biblioteca_Categories_controller.update))

Biblioteca_Categories_route.delete("/Biblioteca/Categories/IdCategory=:IdCategory", Biblioteca_Categories_schema.remove, AsyncHandler(Biblioteca_Categories_controller.delete))