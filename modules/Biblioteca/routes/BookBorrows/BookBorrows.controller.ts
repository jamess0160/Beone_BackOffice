import { Request, Response } from "express"
import { Biblioteca_BookBorrows_model } from './BookBorrows.model'
import { CreateBookBorrow } from "./sections/POST/create/create"
import { ReturnBook } from "./sections/PUT/returnBook"
import { KnexConnection } from "root/Utils/Connections/Knex/KnexConnection"
import { GetBookBorrowReport } from "./sections/POST/getReport"

class Controller {

    private readonly GetBookBorrowReport = new GetBookBorrowReport()

    getLastFromBook = async (req: Request, res: Response) => {
        res.json(await Biblioteca_BookBorrows_model.getLastFromBook(Number(req.params.IdBook)))
    }

    getReport = async (req: Request, res: Response) => {
        res.json(await this.GetBookBorrowReport.run(req.body))
    }

    create = async (req: Request, res: Response) => {
        res.json(await KnexConnection.transaction((tx) => new CreateBookBorrow(tx).run(req.body, res.locals.MessageKey)))
    }

    returnBook = async (req: Request, res: Response) => {
        res.json(await KnexConnection.transaction((tx) => new ReturnBook(tx).run(parseInt(req.params.IdBook), res.locals.MessageKey)))
    }
}

export const Biblioteca_BookBorrows_controller = new Controller()