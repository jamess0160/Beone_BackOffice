import moment from "moment";
import { Biblioteca_BookBorrows_model } from "../../BookBorrows.model";

export class GetBookBorrowReport {
    public async run(body: ReportPayload): Promise<ReportResult[]> {
        let data = await this.getData(body)

        return data.map<ReportResult>((item) => {
            return {
                IdBookBorrow: item.IdBookBorrow,
                BookTitle: item.Books?.Title || "",
                MemberName: item.Subscriptions?.Users?.Name || "",
                BorrowDate: item.BorrowDate.toString(),
                EstimatedReturnDate: item.ExpectedReturnDate.toString(),
                ReturnDate: item.ReturnDate?.toString(),
            }
        })
    }

    private getData(body: ReportPayload) {

        let startDate = moment(body.startDate, "DD/MM/YYYY").startOf("day").toDate()
        let endDate = moment(body.endDate, "DD/MM/YYYY").endOf("day").toDate()

        let query = Biblioteca_BookBorrows_model.getAllActive().whereBetween("BorrowDate", [startDate, endDate])

        if (body.IdsBooks && body.IdsBooks.length) {
            query.whereIn("IdBook", body.IdsBooks)
        }

        return query.joinActives({
            Books: { selfPath: "IdBook", type: "single" },
            Subscriptions: {
                selfPath: "IdSubscription",
                type: "single",
                append(knex) {
                    return knex.joinActives({
                        Users: { selfPath: "IdUser", type: "single" }
                    })
                },
            }
        })
    }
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