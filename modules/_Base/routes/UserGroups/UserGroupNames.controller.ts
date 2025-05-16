import { Request, Response } from "express"
import { Base_UserGroups_model } from './UserGroupNames.model'

class Controller {

    getAllActive = async (req: Request, res: Response) => {
        res.json(await Base_UserGroups_model.getAllActive())
    }

    getToRegister = async (req: Request, res: Response) => {
        res.json(await Base_UserGroups_model.getAllActive())
    }

    create = async (req: Request, res: Response) => {
        res.json(await Base_UserGroups_model.create(req.body))
    }

    update = async (req: Request, res: Response) => {
        res.json(await Base_UserGroups_model.update(parseInt(req.params.IdUserGroupName), req.body))
    }

    delete = async (req: Request, res: Response) => {
        res.json(await Base_UserGroups_model.delete(parseInt(req.params.IdUserGroupName)))
    }
}

export const Base_UserGroups_controller = new Controller()