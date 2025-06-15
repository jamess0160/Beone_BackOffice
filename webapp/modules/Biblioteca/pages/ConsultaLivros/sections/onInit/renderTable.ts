import { BaseSection } from "bti_framework/utils/base/BaseSection"
import ConsultaLivrosController from "../../config.controller"
import { controlsController } from "bti_framework/Frame/controls/controlsController"
import HBox from "sap/m/HBox"
import ObjectStatus from "sap/m/ObjectStatus"
import { ConsultaLivrosTypes } from "../types"
import DynamicPage from "sap/f/DynamicPage"

export class RenderTable extends BaseSection<ConsultaLivrosController> {
    public async run() {
        let table = await controlsController.renderTable({
            config: {
                id: "consultaLivros",
                title: "Livros"
            },
            columns: [
                { label: "ID", path: "IdBook" },
                { label: "Título", path: "Title" },
                { label: "Autor", path: "AuthorName" },
                { label: "Status", path: "", template: this.statusTemplate() },
            ],
            data: this.instance.getModel("table")
        })

        this.instance.getById<DynamicPage>("page").setContent(table.component)
    }

    private statusTemplate() {
        return new HBox({
            justifyContent: "Center",
            items: [
                new ObjectStatus({
                    text: "{Status}",
                    state: {
                        path: "Status",
                        formatter: (status?: ConsultaLivrosTypes.TableData['Status']) => {

                            if (status === "Disponivel") {
                                return "Success"
                            }

                            if (status === "Emprestado") {
                                return "Error"
                            }

                            if (status === "Reservado") {
                                return "Warning"
                            }

                            return "None"
                        }
                    }
                })
            ]
        })
    }
}