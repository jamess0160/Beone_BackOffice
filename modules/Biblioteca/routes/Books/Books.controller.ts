import { Request, Response } from "express"
import { Biblioteca_Books_model } from './Books.model'
import { KnexConnection } from "root/Utils/Connections/Knex/KnexConnection"
import { CreateBook } from "./sections/POST/createBook"
import { UpdateBook } from "./sections/PUT/updateBook"
import { SearchBooks } from "./sections/GET/searchBooks"

class Controller {

    private readonly SearchBooks = new SearchBooks()

    getAllActive = async (req: Request, res: Response) => {
        res.json(await Biblioteca_Books_model.getAllActive())
    }

    searchBooks = async (req: Request, res: Response) => {
        res.json(await this.SearchBooks.run((req.query.Search as string)))
    }

    getAllRegister = async (req: Request, res: Response) => {
        res.json(await Biblioteca_Books_model.getAllActive().joinActives({
            Authors: { selfPath: "IdAuthor", type: "single" },
            Categories: { selfPath: "IdCategory", type: "single" },
        }))
    }

    create = async (req: Request, res: Response) => {
        res.json(await KnexConnection.transaction(async (tx) => {
            return new CreateBook(tx).run(req.body)
        }))
    }

    update = async (req: Request, res: Response) => {
        res.json(await KnexConnection.transaction(async (tx) => {
            return new UpdateBook(tx).run(Number(req.params.IdBook), req.body)
        }))
    }

    delete = async (req: Request, res: Response) => {
        res.json(await Biblioteca_Books_model.delete(Number(req.params.IdBook)))
    }
}

export const Biblioteca_Books_controller = new Controller()