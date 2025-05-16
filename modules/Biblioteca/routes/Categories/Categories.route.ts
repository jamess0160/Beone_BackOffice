import express from "express"
import { Biblioteca_Categories_controller } from "./Categories.controller"
import { AsyncHandler } from "root/Utils/AsyncHandler"
import { Biblioteca_Categories_schema } from "./Categories.schema"

export const Biblioteca_Categories_route = express()

Biblioteca_Categories_route.get("/Biblioteca/Categories/all/active", Biblioteca_Categories_schema.getAll, AsyncHandler(Biblioteca_Categories_controller.getAllActive))