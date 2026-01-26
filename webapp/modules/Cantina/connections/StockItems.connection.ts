import { Database } from "bti_framework/utils/Database";
import { EstoqueTypes } from "../pages/Estoque/sections/type";

class Connection {

    public async getToStockControl() {
        let { data } = await axios.get<EstoqueTypes.StockItems[]>("/Cantina/StockItems/stockControl")
        return data
    }

    public async getAll() {
        let { data } = await axios.get<Database.StockItems[]>("/Cantina/StockItems/all")
        return data
    }

    public async getValids() {
        let { data } = await axios.get<Database.StockItems[]>("/Cantina/StockItems/valid")
        return data
    }

    public async create(body: EstoqueTypes.SendApiData) {
        let { data } = await axios.post("/Cantina/StockItems", body)
        return data
    }

    public async update(IdStockItem: number, body: EstoqueTypes.SendApiData) {
        let { data } = await axios.put(`/Cantina/StockItems/IdStockItem=${IdStockItem}`, body)
        return data
    }

    public async expire(IdStockItem: number) {
        let { data } = await axios.put(`/Cantina/StockItems/expire/IdStockItem=${IdStockItem}`)
        return data
    }

    public async delete(IdStockItem: number) {
        let { data } = await axios.delete(`/Cantina/StockItems/IdStockItem=${IdStockItem}`)
        return data
    }
}

export const Cantina_StockItems_Connection = new Connection()