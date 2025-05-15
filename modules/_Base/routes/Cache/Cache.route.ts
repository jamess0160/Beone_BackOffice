import express from "express"
import { Base_Cache_controller } from "./Cache.controller"
import { AsyncHandler } from "root/Utils/AsyncHandler"

export const Base_Cache_route = express()

Base_Cache_route.post("/Base/Cache", AsyncHandler(Base_Cache_controller.set))