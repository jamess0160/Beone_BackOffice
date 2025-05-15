import express from "express"
import { Base_Users_controller } from "./Users.controller"
import { AsyncHandler } from "root/Utils/AsyncHandler"

export const Base_Users_route = express()

Base_Users_route.get("/Base/Users/login=:login/password=:password", AsyncHandler(Base_Users_controller.validateLogin, false))

Base_Users_route.get("/Base/Users/register", AsyncHandler(Base_Users_controller.getToRegister))

Base_Users_route.get("/Base/Users/getSelf", AsyncHandler(Base_Users_controller.getSelf))

Base_Users_route.get("/Base/Users/checkLogin/Login=:Login/IdCompany=:IdCompany", AsyncHandler(Base_Users_controller.checkLogin))

Base_Users_route.post("/Base/Users", AsyncHandler(Base_Users_controller.create))

Base_Users_route.put("/Base/Users/IdUser=:IdUser", AsyncHandler(Base_Users_controller.update))

Base_Users_route.put("/Base/Users/updatePassword/newPassword=:newPassword", AsyncHandler(Base_Users_controller.updatePassword))

Base_Users_route.delete("/Base/Users/IdUser=:IdUser", AsyncHandler(Base_Users_controller.delete))