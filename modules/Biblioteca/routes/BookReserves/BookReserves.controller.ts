import { Request, Response } from "express"
import { Biblioteca_BookReserves_model } from './BookReserves.model'
import { CreateBookReserve } from "./sections/POST/create"

class Controller {

    private readonly Create = new CreateBookReserve()

    create = async (req: Request, res: Response) => {
        res.json(await this.Create.run(req.body))
    }

    delete = async (req: Request, res: Response) => {
        res.json(await Biblioteca_BookReserves_model.delete(parseInt(req.params.IdBookReserve)))
    }
}

export const Biblioteca_BookReserves_controller = new Controller()