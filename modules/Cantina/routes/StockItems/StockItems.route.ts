import express from "express"
import { Cantina_StockItems_controller } from "./StockItems.controller"
import { AsyncHandler } from "root/Utils/AsyncHandler"
import { Cantina_StockItems_schema } from "./StockItems.schema"

export const Cantina_StockItems_route = express()

Cantina_StockItems_route.get("/Cantina/StockItems/stockControl", Cantina_StockItems_schema.getToStockControl, AsyncHandler(Cantina_StockItems_controller.getToStockControl))

Cantina_StockItems_route.get("/Cantina/StockItems/all", Cantina_StockItems_schema.getAll, AsyncHandler(Cantina_StockItems_controller.getAll))

Cantina_StockItems_route.get("/Cantina/StockItems/valid", Cantina_StockItems_schema.getValids, AsyncHandler(Cantina_StockItems_controller.getValids))

Cantina_StockItems_route.post("/Cantina/StockItems", Cantina_StockItems_schema.create, AsyncHandler(Cantina_StockItems_controller.create))

Cantina_StockItems_route.put("/Cantina/StockItems/IdStockItem=:IdStockItem", Cantina_StockItems_schema.update, AsyncHandler(Cantina_StockItems_controller.update))

Cantina_StockItems_route.put("/Cantina/StockItems/expire/IdStockItem=:IdStockItem", Cantina_StockItems_schema.expire, AsyncHandler(Cantina_StockItems_controller.expire))

Cantina_StockItems_route.delete("/Cantina/StockItems/IdStockItem=:IdStockItem", Cantina_StockItems_schema.remove, AsyncHandler(Cantina_StockItems_controller.delete))