import { Request, Response } from "express"
import { Biblioteca_PaidFines_model } from './PaidFines.model'

class Controller {

    getAllUnpaid = async (req: Request, res: Response) => {
        res.json(await Biblioteca_PaidFines_model.getAllUnpaid())
    }

    create = async (req: Request, res: Response) => {
        res.json(await Biblioteca_PaidFines_model.create(req.body))
    }

    update = async (req: Request, res: Response) => {
        res.json(await Biblioteca_PaidFines_model.update(parseInt(req.params.IdPaidFine), req.body))
    }

}

export const Biblioteca_PaidFines_controller = new Controller()