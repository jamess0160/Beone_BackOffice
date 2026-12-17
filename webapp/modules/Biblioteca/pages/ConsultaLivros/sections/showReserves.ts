import { BaseSection } from "bti_framework/utils/base/BaseSection"
import ConsultaLivrosController from "../config.controller"
import { ConsultaLivrosTypes } from "./types"
import Dialog from "sap/m/Dialog"
import List from "sap/m/List"
import StandardListItem from "sap/m/StandardListItem"
import Button from "sap/m/Button"
import moment from "moment"

export class ShowReserves extends BaseSection<ConsultaLivrosController> {
    public run(row: ConsultaLivrosTypes.TableData) {
        let dialog = new Dialog({
            title: `Reservas — ${row.Title}`,
            contentWidth: "25rem",
            content: new List({
                items: row.Reserves.map((reserve, index) => this.getListItem(reserve, index))
            }),
        })

        dialog.setEndButton(new Button({
            text: "Fechar",
            press: () => {
                dialog.close()
                dialog.destroy()
            }
        }))

        dialog.open()
    }

    private getListItem(reserve: ConsultaLivrosTypes.BookReserve, index: number) {
        return new StandardListItem({
            title: `${index + 1}º — ${reserve.MemberName}`,
            description: `Reservado em ${moment(reserve.CreatedDate).format("DD/MM/YYYY HH:mm")}`,
        })
    }
}
