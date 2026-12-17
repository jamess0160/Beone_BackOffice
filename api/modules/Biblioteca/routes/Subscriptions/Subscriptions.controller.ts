import { Request, Response } from "express"
import { Biblioteca_Subscriptions_model } from './Subscriptions.model'
import { CreateSubscription } from "./sections/POST/createSubscription"
import { UpdateSubscription } from "./sections/PUT/updateSubscription"
import { DeleteSubscription } from "./sections/DELETE/deleteSubscription"

class Controller {

    private readonly Create = new CreateSubscription()
    private readonly Update = new UpdateSubscription()
    private readonly Delete = new DeleteSubscription()

    getAllActive = async (req: Request, res: Response) => {
        res.json(await Biblioteca_Subscriptions_model.getAllActive().joinActives({
            Users: { selfPath: "IdUser", type: "single" }
        }))
    }

    create = async (req: Request, res: Response) => {
        res.json(await this.Create.run(req.body))
    }

    update = async (req: Request, res: Response) => {
        res.json(await this.Update.run(Number(req.params.IdSubscription), req.body))
    }

    delete = async (req: Request, res: Response) => {
        res.json(await this.Delete.run(Number(req.params.IdSubscription)))
    }

}

export const Biblioteca_Subscriptions_controller = new Controller()