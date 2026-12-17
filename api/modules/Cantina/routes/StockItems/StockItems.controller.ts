import { Request, Response } from "express"
import { Cantina_StockItems_model } from './StockItems.model'
import { GetToStockControl } from "./sections/GET/getToStockControl"
import moment from "moment"

class Controller {

    private readonly GetToStockControl = new GetToStockControl()

    getToStockControl = async (req: Request, res: Response) => {
        res.json(await this.GetToStockControl.run())
    }

    getAll = async (req: Request, res: Response) => {
        res.json(await Cantina_StockItems_model.getAll())
    }

    getValids = async (req: Request, res: Response) => {
        res.json(await Cantina_StockItems_model.getValids())
    }

    create = async (req: Request, res: Response) => {
        res.json(await Cantina_StockItems_model.create(req.body))
    }

    update = async (req: Request, res: Response) => {
        res.json(await Cantina_StockItems_model.update(parseInt(req.params.IdStockItem), req.body))
    }

    expire = async (req: Request, res: Response) => {
        res.json(await Cantina_StockItems_model.update(parseInt(req.params.IdStockItem), {
            ExpirationDate: moment().subtract(1, "day").toDate()
        }))
    }

    delete = async (req: Request, res: Response) => {
        res.json(await Cantina_StockItems_model.delete(parseInt(req.params.IdStockItem)))
    }
}

export const Cantina_StockItems_controller = new Controller()