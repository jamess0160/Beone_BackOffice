import { Request, Response } from "express"
import { Biblioteca_LateFines_model } from './LateFines.model'

class Controller {

    getAllUnpaid = async (req: Request, res: Response) => {
        res.json(await Biblioteca_LateFines_model.getAllUnpaid())
    }

    create = async (req: Request, res: Response) => {
        res.json(await Biblioteca_LateFines_model.create(req.body))
    }

    update = async (req: Request, res: Response) => {
        res.json(await Biblioteca_LateFines_model.update(parseInt(req.params.IdPaidFine), req.body))
    }

}

export const Biblioteca_LateFines_controller = new Controller()