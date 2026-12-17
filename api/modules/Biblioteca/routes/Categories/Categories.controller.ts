import { Request, Response } from "express"
import { Biblioteca_Categories_model } from './Categories.model'

class Controller {

    getAllActive = async (req: Request, res: Response) => {
        res.json(await Biblioteca_Categories_model.getAllActive())
    }

}

export const Biblioteca_Categories_controller = new Controller()