import { Request, Response } from "express"
import { Base_UserInGroups_model } from './UserInGroups.model'

class Controller {

    getAllActive = async (req: Request, res: Response) => {
        res.json(await Base_UserInGroups_model.getAllActive())
    }

    create = async (req: Request, res: Response) => {
        res.json(await Base_UserInGroups_model.create(req.body))
    }

    update = async (req: Request, res: Response) => {
        res.json(await Base_UserInGroups_model.update(parseInt(req.params.IdUserInGroup), req.body))
    }

    delete = async (req: Request, res: Response) => {
        res.json(await Base_UserInGroups_model.delete(parseInt(req.params.IdUserInGroup)))
    }
}

export const Base_UserInGroups_controller = new Controller()