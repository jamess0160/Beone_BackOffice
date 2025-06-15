import { Database } from "bti_framework/utils/Database";
import { ConsultaLivrosTypes } from "../pages/ConsultaLivros/sections/types";

class BooksConnections {

    public async getAllActive() {
        let { data } = await axios.get<Database.Books[]>("/Biblioteca/Books/all/active")
        return data
    }

    public async searchBooks(Search: string) {
        let { data } = await axios.get<ConsultaLivrosTypes.TableData[]>("/Biblioteca/Books/search", { params: { Search } })
        return data
    }
}

export const Biblioteca_Books_Connections = new BooksConnections()