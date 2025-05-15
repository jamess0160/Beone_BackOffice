import express from "express"
import { AsyncHandler } from "root/Utils/AsyncHandler"
import { Base_UserInGroups_controller } from "./UserInGroups.controller"

export const Base_UserInGroups_route = express()

Base_UserInGroups_route.get("/Base/UserInGroups/all/active", AsyncHandler(Base_UserInGroups_controller.getAllActive))

Base_UserInGroups_route.post("/Base/UserInGroups", AsyncHandler(Base_UserInGroups_controller.create))

Base_UserInGroups_route.put("/Base/UserInGroups/IdUserInGroup=:IdUserInGroup", AsyncHandler(Base_UserInGroups_controller.update))

Base_UserInGroups_route.delete("/Base/UserInGroups/IdUserInGroup=:IdUserInGroup", AsyncHandler(Base_UserInGroups_controller.delete))