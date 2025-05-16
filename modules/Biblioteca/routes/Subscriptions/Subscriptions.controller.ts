import { Request, Response } from "express"
import { Biblioteca_Subscriptions_model } from './Subscriptions.model'

class Controller {

    create = async (req: Request, res: Response) => {
        res.json(await Biblioteca_Subscriptions_model.create(req.body))
    }
    
}

export const Biblioteca_Subscriptions_controller = new Controller()