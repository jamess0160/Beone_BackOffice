import { Database } from "bti_framework/utils/Database";

class BookReservesConnections {

    public create(body: CreateBookReserve) {
        return axios.post("/Biblioteca/BookReserves", body)
    }
}

export const Biblioteca_BookReserves_Connections = new BookReservesConnections()

interface CreateBookReserve {
    IdBook: number
    IdSubscription: number
}