import { Request, Response } from "express"
import { GetLateFinesReport } from "./sections/POST/getReport"

class Controller {

    private readonly GetLateFinesReport = new GetLateFinesReport()

    getReport = async (req: Request, res: Response) => {
        res.json(await this.GetLateFinesReport.run(req.body))
    }

}

export const Biblioteca_LateFines_controller = new Controller()