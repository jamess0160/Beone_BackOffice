import express from "express"
import { AsyncHandler } from "root/Utils/AsyncHandler"
import { Base_UsersXUserGroups_controller } from "./UsersXUserGroups.controller"

export const Base_UsersXUserGroups_route = express()

Base_UsersXUserGroups_route.get("/Base/UsersXUserGroups/all/active", AsyncHandler(Base_UsersXUserGroups_controller.getAllActive))

Base_UsersXUserGroups_route.post("/Base/UsersXUserGroups", AsyncHandler(Base_UsersXUserGroups_controller.create))

Base_UsersXUserGroups_route.put("/Base/UsersXUserGroups/IdUserXUserGroup=:IdUserXUserGroup", AsyncHandler(Base_UsersXUserGroups_controller.update))

Base_UsersXUserGroups_route.delete("/Base/UsersXUserGroups/IdUserXUserGroup=:IdUserXUserGroup", AsyncHandler(Base_UsersXUserGroups_controller.delete))