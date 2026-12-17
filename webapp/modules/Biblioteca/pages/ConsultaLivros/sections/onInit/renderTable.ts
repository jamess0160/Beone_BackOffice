import { BaseSection } from "bti_framework/utils/base/BaseSection"
import ConsultaLivrosController from "../../config.controller"
import { controlsController } from "bti_framework/Frame/controls/controlsController"
import HBox from "sap/m/HBox"
import ObjectStatus from "sap/m/ObjectStatus"
import Text from "sap/m/Text"
import Link from "sap/m/Link"
import { ConsultaLivrosTypes } from "../types"
import DynamicPage from "sap/f/DynamicPage"
import Device from "sap/ui/Device"
import { reservesText, statusState } from "../formatters"

/** Desktop: troca o conteúdo da página pela tabela. No mobile fica a lista declarada no index.view.xml. */
export class RenderTable extends BaseSection<ConsultaLivrosController> {
    public async run() {
        if (Device.browser.mobile) {
            return
        }

        let table = await controlsController.renderTable({
            config: {
                id: "consultaLivros",
                title: "Livros"
            },
            columns: [
                { label: "ID", path: "IdBook" },
                { label: "Título", path: "Title" },
                { label: "Autor", path: "AuthorName" },
                { label: "Emprestado para", path: "BorrowerName" },
                { label: "Reservado por", path: "", template: this.reservesTemplate() },
                { label: "Status", path: "", template: this.statusTemplate() },
            ],
            data: this.instance.getModel("table")
        })

        let page = this.instance.getById<DynamicPage>("page")

        page.getContent()?.destroy() // lista mobile do XML, não usada no desktop
        page.setContent(table.component)
    }

    /** Uma reserva: mostra o nome. Mais de uma: link "Nome (+N)" que abre a fila em um popup. */
    private reservesTemplate() {
        return new HBox({
            items: [
                new Text({
                    text: { path: "Reserves", formatter: reservesText },
                    visible: {
                        path: "Reserves",
                        formatter: (reserves?: ConsultaLivrosTypes.BookReserve[]) => (reserves?.length || 0) <= 1
                    },
                }),
                new Link({
                    text: { path: "Reserves", formatter: reservesText },
                    visible: {
                        path: "Reserves",
                        formatter: (reserves?: ConsultaLivrosTypes.BookReserve[]) => (reserves?.length || 0) > 1
                    },
                    press: (event) => {
                        let row = (event.getSource() as Link).getBindingContext()?.getObject() as ConsultaLivrosTypes.TableData
                        this.instance.ShowReserves.run(row)
                    }
                }),
            ]
        })
    }

    private statusTemplate() {
        return new HBox({
            justifyContent: "Center",
            items: [
                new ObjectStatus({
                    text: "{Status}",
                    state: { path: "Status", formatter: statusState }
                })
            ]
        })
    }
}