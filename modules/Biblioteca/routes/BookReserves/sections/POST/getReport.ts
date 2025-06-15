import moment from "moment";
import { Biblioteca_BookReserves_model } from "../../BookReserves.model";

export class GetBookReserveReport {
    public async run(body: ReportPayload): Promise<ReportResult[]> {
        let data = await this.getData(body)

        return data.map<ReportResult>((item) => {
            return {
                IdBookReserve: item.IdBookReserve,
                BookTitle: item.Books?.Title || "",
                MemberName: item.Subscriptions?.Users?.Name || "",
                CreatedDate: item.CreatedDate.toString(),
                Finished: item.Finished,
            }
        })
    }

    private getData(body: ReportPayload) {

        let startDate = moment(body.startDate, "DD/MM/YYYY").startOf("day").toDate()
        let endDate = moment(body.endDate, "DD/MM/YYYY").endOf("day").toDate()

        let query = Biblioteca_BookReserves_model.getAllActive().whereBetween("CreatedDate", [startDate, endDate])

        if (body.IdsBooks && body.IdsBooks.length) {
            query.whereIn("IdBook", body.IdsBooks)
        }

        if (body.IdsSubscriptions && body.IdsSubscriptions.length) {
            query.whereIn("IdSubscription", body.IdsSubscriptions)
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