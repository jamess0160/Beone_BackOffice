import { Request, Response } from "express"

class Controller {

    get = async (req: Request, res: Response) => {
        res.json(Date.now())
    }
}

export const Base_Time_controller = new Controller()