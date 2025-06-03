import { Request, Response } from "express"
import { Biblioteca_BookBorrows_model } from './BookBorrows.model'
import { CreateBookBorrow } from "./sections/POST/create/create"
import { ReturnBook } from "./sections/PUT/returnBook"
import { KnexConnection } from "root/Utils/Connections/Knex/KnexConnection"

class Controller {

    private readonly ReturnBook = new ReturnBook()

    getLastFromBook = async (req: Request, res: Response) => {
        res.json(await Biblioteca_BookBorrows_model.getLastFromBook(Number(req.params.IdBook)))
    }

    create = async (req: Request, res: Response) => {
        res.json(await KnexConnection.transaction((tx) => new CreateBookBorrow(tx).run(req.body, res.locals.user_id)))
    }

    returnBook = async (req: Request, res: Response) => {
        res.json(await this.ReturnBook.run(parseInt(req.params.IdBook)))
    }
}

export const Biblioteca_BookBorrows_controller = new Controller()