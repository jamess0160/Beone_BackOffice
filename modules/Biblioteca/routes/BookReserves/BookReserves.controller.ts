import { Request, Response } from "express"
import { CreateBookReserve } from "./sections/POST/create"
import { GetBookReserveReport } from "./sections/POST/getReport"

class Controller {

    private readonly Create = new CreateBookReserve()
    private readonly GetBookReserveReport = new GetBookReserveReport()

    create = async (req: Request, res: Response) => {
        res.json(await this.Create.run(req.body, res.locals.MessageKey))
    }

    getReport = async (req: Request, res: Response) => {
        res.json(await this.GetBookReserveReport.run(req.body))
    }
}

export const Biblioteca_BookReserves_controller = new Controller()