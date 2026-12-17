import { Request, Response } from "express"
import { GetLateFinesReport } from "./sections/POST/getReport"
import { PayFine } from "./sections/PUT/payFine"

class Controller {

    private readonly GetLateFinesReport = new GetLateFinesReport()
    private readonly PayFine = new PayFine()

    getReport = async (req: Request, res: Response) => {
        res.json(await this.GetLateFinesReport.run(req.body))
    }

    payFine = async (req: Request, res: Response) => {
        res.json(await this.PayFine.run(req.body.IdSubscription, res.locals.MessageKey))
    }
}

export const Biblioteca_LateFines_controller = new Controller()