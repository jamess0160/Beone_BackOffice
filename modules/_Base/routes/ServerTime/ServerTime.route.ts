import express from "express"
import { AsyncHandler } from "root/Utils/AsyncHandler"
import { Base_Time_controller } from "./ServerTime.controller"

export const Base_ServerTime_route = express()

Base_ServerTime_route.get("/Base/ServerTime", AsyncHandler(Base_Time_controller.get, false))
