import { KnexConnectionType } from "root/Utils/Connections/Knex/KnexConnection"
import { class_Biblioteca_Authors_model } from "../../Authors/Authors.model"
import { class_Biblioteca_Categories_model } from "../../Categories/Categories.model"

export class BooksUtils {

    private readonly Biblioteca_Authors_model: class_Biblioteca_Authors_model
    private readonly Biblioteca_Categories_model: class_Biblioteca_Categories_model


    constructor(tx: KnexConnectionType) {
        this.Biblioteca_Authors_model = new class_Biblioteca_Authors_model(tx)
        this.Biblioteca_Categories_model = new class_Biblioteca_Categories_model(tx)
    }

    public async getAuthor(name: string) {
        let author = await this.Biblioteca_Authors_model.getByName(name)

        if (!author) {
            let [{ IdAuthor }] = await this.Biblioteca_Authors_model.create({ Name: name })
            return IdAuthor
        }

        return author.IdAuthor
    }

    public async getCategory(description: string) {
        let category = await this.Biblioteca_Categories_model.getByDescription(description)

        if (!category) {
            let [{ IdCategory }] = await this.Biblioteca_Categories_model.create({ Description: description })
            return IdCategory
        }

        return category.IdCategory
    }

}
