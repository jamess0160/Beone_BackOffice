import express from "express"
import { Base_Utils_controller } from "./Utils.controller"
import { AsyncHandler } from "root/Utils/AsyncHandler"
import { Base_Utils_schema } from "./Utils.schema"

export const Base_Utils_route = express()

Base_Utils_route.post("/Base/Utils/Messages", Base_Utils_schema.receiveResultMessage, AsyncHandler(Base_Utils_controller.receiveResultMessage))