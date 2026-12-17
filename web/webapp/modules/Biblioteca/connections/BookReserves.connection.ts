import { Database } from "bti_framework/utils/Database";

class BookReservesConnections {

    public create(body: CreateBookReserve) {
        return axios.post("/Biblioteca/BookReserves", body)
    }

    public cancel(body: CancelBookReserve) {
        return axios.put("/Biblioteca/BookReserves/cancel", body)
    }

    public async getReport(body: ReportPayload) {
        let { data } = await axios.post<ReportResult[]>("/Biblioteca/BookReserves/report", body)
        return data
    }
}

export const Biblioteca_BookReserves_Connections = new BookReservesConnections()

interface CreateBookReserve {
    IdBook: number
    IdSubscription: number
}

interface CancelBookReserve {
    IdBook: number
    IdSubscription: number
}

interface ReportPayload {
    startDate: string
    endDate: string
    IdsSubscriptions?: number[]
    IdsBooks?: number[]
}

interface ReportResult {
    IdBookReserve: number
    BookTitle: string
    MemberName: string
    CreatedDate: string
    Finished: boolean
}