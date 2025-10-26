import { Request, Response } from "express"
import { Cantina_StockItems_model } from './StockItems.model'

class Controller {

    getAll = async (req: Request, res: Response) => {
        res.json(await Cantina_StockItems_model.getAll())
    }

    create = async (req: Request, res: Response) => {
        res.json(await Cantina_StockItems_model.create(req.body))
    }

    update = async (req: Request, res: Response) => {
        res.json(await Cantina_StockItems_model.update(parseInt(req.params.IdStockItem), req.body))
    }

    delete = async (req: Request, res: Response) => {
        res.json(await Cantina_StockItems_model.delete(parseInt(req.params.IdStockItem)))
    }
}

export const Cantina_StockItems_controller = new Controller()