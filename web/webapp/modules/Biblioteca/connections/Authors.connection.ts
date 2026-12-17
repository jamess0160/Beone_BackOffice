import { Database } from "bti_framework/utils/Database";

class AuthorsConnections {

    public async getAll() {
        let { data } = await axios.get<Database.Authors[]>("/Biblioteca/Authors/all/active")
        return data
    }
}

export const Biblioteca_Authors_Connections = new AuthorsConnections()