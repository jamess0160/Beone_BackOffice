import { Request, Response } from "express"
import { Base_UsersXUserGroups_model } from './UsersXUserGroups.model'

class Controller {

    getAllActive = async (req: Request, res: Response) => {
        res.json(await Base_UsersXUserGroups_model.getAllActive())
    }

    create = async (req: Request, res: Response) => {
        res.json(await Base_UsersXUserGroups_model.create(req.body))
    }

    update = async (req: Request, res: Response) => {
        res.json(await Base_UsersXUserGroups_model.update(parseInt(req.params.IdUserGroup), req.body))
    }

    delete = async (req: Request, res: Response) => {
        res.json(await Base_UsersXUserGroups_model.delete(parseInt(req.params.IdUserGroup)))
    }
}

export const Base_UsersXUserGroups_controller = new Controller()