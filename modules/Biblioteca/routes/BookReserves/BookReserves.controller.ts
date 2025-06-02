import { Request, Response } from "express"
import { Biblioteca_BookReserves_model } from './BookReserves.model'

class Controller {

    getAllActive = async (req: Request, res: Response) => {
        res.json(await Biblioteca_BookReserves_model.getAllActive())
    }

    create = async (req: Request, res: Response) => {
        res.json(await Biblioteca_BookReserves_model.create(req.body))
    }

    update = async (req: Request, res: Response) => {
        res.json(await Biblioteca_BookReserves_model.update(parseInt(req.params.IdBookReserve), req.body))
    }

    delete = async (req: Request, res: Response) => {
        res.json(await Biblioteca_BookReserves_model.delete(parseInt(req.params.IdBookReserve)))
    }
}

export const Biblioteca_BookReserves_controller = new Controller()