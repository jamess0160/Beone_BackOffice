import express from "express"
import { AsyncHandler } from "root/Utils/AsyncHandler"
import { Base_UserGroups_controller } from "./UserGroupNames.controller"

export const Base_UserGroups_route = express()

Base_UserGroups_route.get("/Base/UserGroups/all/active", AsyncHandler(Base_UserGroups_controller.getAllActive))

Base_UserGroups_route.post("/Base/UserGroups", AsyncHandler(Base_UserGroups_controller.create))

Base_UserGroups_route.put("/Base/UserGroups/IdUserGroup=:IdUserGroup", AsyncHandler(Base_UserGroups_controller.update))

Base_UserGroups_route.delete("/Base/UserGroups/IdUserGroup=:IdUserGroup", AsyncHandler(Base_UserGroups_controller.delete))