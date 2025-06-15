import { Database } from "bti_framework/utils/Database";

class LateFinesConnections {

    public async getReports(body: ReportPayload) {
        let { data } = await axios.post<ReportResult[]>("/Biblioteca/LateFines/report", body)
        return data
    }

    public payFine(IdSubscription: number) {
        return axios.put("/Biblioteca/LateFines/pay", { IdSubscription })
    }
}

export const Biblioteca_LateFines_Connections = new LateFinesConnections()

interface ReportPayload {
    startDate: string
    endDate: string
    IdsSubscriptions?: number[]
}

interface ReportResult {
    IdLatefine: number
    BookTitle: string
    MemberName: string
    CreatedDate: string
    FineValue: number
    Paid: boolean
}