import { Request, Response } from "express"
import { Biblioteca_Books_model } from './Books.model'

class Controller {

    getAllActive = async (req: Request, res: Response) => {
        res.json(await Biblioteca_Books_model.getAllActive())
    }

    create = async (req: Request, res: Response) => {
        res.json(await Biblioteca_Books_model.create(req.body))
    }

    update = async (req: Request, res: Response) => {
        res.json(await Biblioteca_Books_model.update(parseInt(req.params.IdBook), req.body))
    }

    delete = async (req: Request, res: Response) => {
        res.json(await Biblioteca_Books_model.delete(parseInt(req.params.IdBook)))
    }
}

export const Biblioteca_Books_controller = new Controller()