import { Database } from "bti_framework/utils/Database";

class CategoriesConnections {

    public async getAll() {
        let { data } = await axios.get<Database.Categories[]>("/Biblioteca/Categories/all/active")
        return data
    }
}

export const Biblioteca_Categories_Connections = new CategoriesConnections()