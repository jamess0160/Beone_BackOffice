import express from "express"
import { Biblioteca_Authors_controller } from "./Authors.controller"
import { AsyncHandler } from "root/Utils/AsyncHandler"
import { Biblioteca_Authors_schema } from "./Authors.schema"

export const Biblioteca_Authors_route = express()

Biblioteca_Authors_route.get("/Biblioteca/Authors/all/active", Biblioteca_Authors_schema.getAll, AsyncHandler(Biblioteca_Authors_controller.getAllActive))