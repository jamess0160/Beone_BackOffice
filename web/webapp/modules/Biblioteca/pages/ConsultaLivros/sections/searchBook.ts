import { BaseSection } from "bti_framework/utils/base/BaseSection";
import ConsultaLivrosController from "../config.controller";
import { utils } from "bti_framework/utils/Utils/Utils";
import { Biblioteca_Books_Connections } from "bti_framework/modules/Biblioteca/connections/Books.connection";

export class SearchBook extends BaseSection<ConsultaLivrosController> {
    public async run() {
        try {
            this.instance.busy = true

            let search = this.instance.getModel("form").getProperty("/Search")

            let data = await Biblioteca_Books_Connections.searchBooks(search ? search : undefined)

            this.instance.getModel("table").setData(data)

        } catch (error) {
            utils.HandleError.run(error, "Ocorreu um erro ao carregar os livros!")
        } finally {
            this.instance.busy = false
        }
    }
}