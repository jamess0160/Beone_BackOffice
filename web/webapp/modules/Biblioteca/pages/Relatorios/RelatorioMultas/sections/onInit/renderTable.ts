import { BaseSection } from "bti_framework/utils/base/BaseSection";
import RelatorioMultasController from "../../config.controller";
import { controlsController } from "bti_framework/Frame/controls/controlsController";
import DynamicPage from "sap/f/DynamicPage";
import { utils } from "bti_framework/utils/Utils/Utils";

export class RenderTable extends BaseSection<RelatorioMultasController> {
    public async run() {
        let table = await controlsController.renderTable({
            config: {
                id: "relatorio_multas",
                title: "Multas",
            },
            columns: [
                { label: "ID", path: "IdLatefine" },
                { label: "Livro", path: "BookTitle" },
                { label: "Membro", path: "MemberName" },
                { label: "Data", path: "CreatedDate", formatter: utils.Formatters.dateTimeFormatter },
                { label: "Valor", path: "FineValue", formatter: utils.Formatters.priceFormatter },
                { label: "Status", path: "Paid", formatter: this.statusFormatter },
            ],
            data: this.instance.getModel("table"),
        })

        this.instance.getById<DynamicPage>("page").setContent(table.component)
    }

    private statusFormatter(status?: boolean) {
        if (status === true) {
            return "Pago"
        }

        if (status === false) {
            return "Pendente"
        }

        return ""
    }
}