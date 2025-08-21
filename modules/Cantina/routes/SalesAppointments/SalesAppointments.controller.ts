import { Request, Response } from "express"
import { CreateSalesAppointments } from "./sections/POST/create"
import { GetSalesAppointmentsReport } from "./sections/POST/getReports"

class Controller {

    private readonly GetReport = new GetSalesAppointmentsReport()
    private readonly Create = new CreateSalesAppointments()

    getReports = async (req: Request, res: Response) => {
        res.json(await this.GetReport.run(req.body))
    }

    create = async (req: Request, res: Response) => {
        res.json(await this.Create.run(req.body, res.locals.IdUser))
    }
}

export const Cantina_SalesAppointments_controller = new Controller()