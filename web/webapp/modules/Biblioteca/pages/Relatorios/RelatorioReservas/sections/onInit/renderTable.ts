import { BaseSection } from "bti_framework/utils/base/BaseSection";
import RelatorioReservasController from "../../config.controller";
import { controlsController } from "bti_framework/Frame/controls/controlsController";
import DynamicPage from "sap/f/DynamicPage";
import { utils } from "bti_framework/utils/Utils/Utils";

export class RenderTable extends BaseSection<RelatorioReservasController> {
    public async run() {
        let table = await controlsController.renderTable({
            config: {
                id: "relatorio_reservas",
                title: "Reservas",
            },
            columns: [
                { label: "ID", path: "IdBookReserve" },
                { label: "Livro", path: "BookTitle" },
                { label: "Membro", path: "MemberName" },
                { label: "Data", path: "CreatedDate", formatter: utils.Formatters.dateTimeFormatter },
                { label: "Status", path: "Finished", formatter: this.statusFormatter },
            ],
            data: this.instance.getModel("table"),
        })

        this.instance.getById<DynamicPage>("page").setContent(table.component)
    }

    private statusFormatter(status?: boolean) {
        if (status === true) {
            return "Finalizado"
        }

        if (status === false) {
            return "Pendente"
        }

        return ""
    }
}