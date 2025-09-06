import { Request, Response } from "express"
import { CreateSalesAppointments } from "./sections/POST/create"
import { GetSalesAppointmentsReport } from "./sections/POST/getReports"
import { UpdateSalesAppointments } from "./sections/PUT/update"
import { DeleteSalesAppointments } from "./sections/DELETE/delete"

class Controller {

    private readonly GetReport = new GetSalesAppointmentsReport()
    private readonly Create = new CreateSalesAppointments()
    private readonly Update = new UpdateSalesAppointments()
    private readonly Delete = new DeleteSalesAppointments()

    getReports = async (req: Request, res: Response) => {
        res.json(await this.GetReport.run(req.body))
    }

    create = async (req: Request, res: Response) => {
        res.json(await this.Create.run(req.body, res.locals.IdUser))
    }

    update = async (req: Request, res: Response) => {
        res.json(await this.Update.run(Number(req.params.IdSalesAppointment), req.body))
    }

    delete = async (req: Request, res: Response) => {
        res.json(await this.Delete.run(Number(req.params.IdSalesAppointment)))
    }
}

export const Cantina_SalesAppointments_controller = new Controller()