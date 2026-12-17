import moment from "moment";
import { Biblioteca_LateFines_model } from "../../LateFines.model";

export class GetLateFinesReport {
    public async run(body: ReportPayload): Promise<ReportResult[]> {
        let data = await this.getData(body)

        return data.map<ReportResult>((item) => {
            return {
                IdLatefine: item.IdLateFine,
                BookTitle: item.BookBorrows?.Books?.Title || "",
                MemberName: item.BookBorrows?.Subscriptions?.Users?.Name || "",
                CreatedDate: item.CreatedDate.toString(),
                FineValue: item.FineValue,
                Paid: Boolean(item.PaidDate),
            }
        })
    }

    private getData(body: ReportPayload) {

        let startDate = moment(body.startDate, "DD/MM/YYYY").startOf("day").toDate()
        let endDate = moment(body.endDate, "DD/MM/YYYY").endOf("day").toDate()

        let query = Biblioteca_LateFines_model.getAllActive().whereBetween("CreatedDate", [startDate, endDate])

        if (body.IdsSubscriptions && body.IdsSubscriptions.length) {
            query.join("BookBorrows as BB", "BB.IdBookBorrow", "IdBookBorrow")
            query.whereIn("BB.IdSubscription", body.IdsSubscriptions)
        }

        return query.joinActives({
            BookBorrows: {
                selfPath: "IdBookBorrow",
                type: "single",
                append(knex) {
                    return knex.joinActives({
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
                },
            },
        })
    }
}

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