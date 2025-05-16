import { KnexConnectionType } from "root/Utils/Connections/Knex/KnexConnection"
import { class_Biblioteca_Books_model } from "../../Books.model"
import { BooksUtils } from "../utils"

export class UpdateBook {

    private readonly BooksUtils: BooksUtils
    private readonly Biblioteca_Books_model: class_Biblioteca_Books_model


    constructor(tx: KnexConnectionType) {
        this.BooksUtils = new BooksUtils(tx)
        this.Biblioteca_Books_model = new class_Biblioteca_Books_model(tx)
    }

    public async run(IdBook: number, data: UpdateBookData) {
        let IdAuthor = await this.BooksUtils.getAuthor(data.AuthorName)
        let IdCategory = await this.BooksUtils.getCategory(data.CategoryDescription)

        return this.Biblioteca_Books_model.update(IdBook, {
            Title: data.Title,
            IdAuthor: IdAuthor,
            IdCategory: IdCategory
        })
    }

}

interface UpdateBookData {
    Title: string
    AuthorName: string
    CategoryDescription: string
}
