import { ApontamentoNamespace } from "../pages/Apontamento/sections/types";

class Connection {

    // public async getAll() {
    //     let { data } = await axios.get<Database.Exemples[]>("/Cantina/Exemples/all/active")
    //     return data
    // }

    public async create(body: ApontamentoNamespace.FormData) {
        let { data } = await axios.post("/Cantina/SalesAppointments", body)
        return data
    }
}

export const Cantina_SalesAppointments_Connection = new Connection()