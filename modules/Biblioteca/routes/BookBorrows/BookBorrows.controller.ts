import { Request, Response } from "express"
import { Biblioteca_BookBorrows_model } from './BookBorrows.model'

class Controller {

    getAllActive = async (req: Request, res: Response) => {
        res.json(await Biblioteca_BookBorrows_model.getAllActive())
    }

    create = async (req: Request, res: Response) => {
        res.json(await Biblioteca_BookBorrows_model.create(req.body))
    }

    update = async (req: Request, res: Response) => {
        res.json(await Biblioteca_BookBorrows_model.update(parseInt(req.params.IdBookBorrow), req.body))
    }

    delete = async (req: Request, res: Response) => {
        res.json(await Biblioteca_BookBorrows_model.delete(parseInt(req.params.IdBookBorrow)))
    }
}

export const Biblioteca_BookBorrows_controller = new Controller()