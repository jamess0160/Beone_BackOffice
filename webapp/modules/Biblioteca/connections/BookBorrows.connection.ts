import { Database } from "bti_framework/utils/Database";

class BookBorrowsConnections {

    public async getLastFromBook(IdBook: number) {
        let { data } = await axios.get<Database.BookBorrows>(`/Biblioteca/BookBorrows/last/IdBook=${IdBook}`)
        return data
    }

    public async getReports(body: ReportPayload) {
        let { data } = await axios.post<ReportResult[]>("/Biblioteca/BookBorrows/report", body)
        return data
    }

    public create(body: CreateBookBorrow) {
        return axios.post("/Biblioteca/BookBorrows", body)
    }

    public returnBook(IdBook: number) {
        return axios.put(`/Biblioteca/BookBorrows/return/IdBook=${IdBook}`)
    }
}

export const Biblioteca_BookBorrows_Connections = new BookBorrowsConnections()

interface CreateBookBorrow {
    IdBook: number
    IdSubscription: number
}

interface ReportPayload {
    startDate: string
    endDate: string
    IdsBooks?: number[]
}

interface ReportResult {
    IdBookBorrow: number
    BookTitle: string
    MemberName: string
    BorrowDate: string
    EstimatedReturnDate: string
    ReturnDate: string
}