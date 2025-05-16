import { Request, Response } from "express"
import { Biblioteca_Authors_model } from './Authors.model'

class Controller {

    getAllActive = async (req: Request, res: Response) => {
        res.json(await Biblioteca_Authors_model.getAllActive())
    }

}

export const Biblioteca_Authors_controller = new Controller()