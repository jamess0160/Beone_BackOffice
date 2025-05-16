import { Request, Response } from "express"
import { Biblioteca_Categories_model } from './Categories.model'

class Controller {

    getAllActive = async (req: Request, res: Response) => {
        res.json(await Biblioteca_Categories_model.getAllActive())
    }

    create = async (req: Request, res: Response) => {
        res.json(await Biblioteca_Categories_model.create(req.body))
    }

    update = async (req: Request, res: Response) => {
        res.json(await Biblioteca_Categories_model.update(parseInt(req.params.IdCategory), req.body))
    }

    delete = async (req: Request, res: Response) => {
        res.json(await Biblioteca_Categories_model.delete(parseInt(req.params.IdCategory)))
    }
}

export const Biblioteca_Categories_controller = new Controller()