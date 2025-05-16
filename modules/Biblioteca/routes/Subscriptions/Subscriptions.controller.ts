import { Request, Response } from "express"
import { Biblioteca_Subscriptions_model } from './Subscriptions.model'

class Controller {

    getAllActive = async (req: Request, res: Response) => {
        res.json(await Biblioteca_Subscriptions_model.getAllActive())
    }

    create = async (req: Request, res: Response) => {
        res.json(await Biblioteca_Subscriptions_model.create(req.body))
    }

    update = async (req: Request, res: Response) => {
        res.json(await Biblioteca_Subscriptions_model.update(parseInt(req.params.IdSubscription), req.body))
    }

    delete = async (req: Request, res: Response) => {
        res.json(await Biblioteca_Subscriptions_model.delete(parseInt(req.params.IdSubscription)))
    }
}

export const Biblioteca_Subscriptions_controller = new Controller()