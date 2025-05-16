import { Request, Response } from "express"
import { Biblioteca_PaidFines_model } from './PaidFines.model'

class Controller {

    getAllActive = async (req: Request, res: Response) => {
        res.json(await Biblioteca_PaidFines_model.getAllActive())
    }

    create = async (req: Request, res: Response) => {
        res.json(await Biblioteca_PaidFines_model.create(req.body))
    }

    update = async (req: Request, res: Response) => {
        res.json(await Biblioteca_PaidFines_model.update(parseInt(req.params.IdPaidFine), req.body))
    }

    delete = async (req: Request, res: Response) => {
        res.json(await Biblioteca_PaidFines_model.delete(parseInt(req.params.IdPaidFine)))
    }
}

export const Biblioteca_PaidFines_controller = new Controller()