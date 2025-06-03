import { Database } from "bti_framework/utils/Database";

class BooksConnections {

    public async getAllActive() {
        let { data } = await axios.get<Database.Books[]>("/Biblioteca/Books/all/active")
        return data
    }
}

export const Biblioteca_Books_Connections = new BooksConnections()