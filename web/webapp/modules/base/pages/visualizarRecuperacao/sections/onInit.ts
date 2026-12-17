import { BaseSection } from "bti_framework/utils/base/BaseSection";
import VisualizarRecuperacaoController from "../config.controller";
import JSONModel from "sap/ui/model/json/JSONModel";
import Event from "sap/ui/base/Event";
import { Database } from "bti_framework/utils/Database";
import { $TableCellClickEventParameters } from "sap/ui/table/Table";
import { Base_PasswordRecovery_Connections } from "bti_framework/modules/base/connections/passwordRecovery.connection";
import { utils } from "bti_framework/utils/Utils/Utils";
import { controlsController } from "bti_framework/Frame/controls/controlsController";
import DynamicPage from "sap/f/DynamicPage";

export class OnInit extends BaseSection<VisualizarRecuperacaoController> {
    public run() {

        this.createModels()
        this.renderTable()

        utils.pooling(this.loadData, 1000, "Ocorreu um erro ao carregar os dados da tabela!", this)
    }

    private createModels(): void {
        this.instance.setModel(new JSONModel([]), "table")
    }

    private async renderTable() {
        let tabela = await controlsController.renderTable({
            config: {
                id: "recupercaoSenha",
                title: "Recuperações"
            },
            columns: [
                { label: "ID", path: "IdPasswordRecovery", widthPoints: 0 },
                { label: "Usuário", path: "Users/Name" },
                { label: "Data", path: "DateEventAsk", formatter: (date: string) => new Date(date).toLocaleString('pt-br') },
            ],
            data: this.instance.getModel("table"),
            componentConfig: {
                selectionBehavior: "RowOnly",
                selectionMode: "Single",
                cellClick: this.onCellClick.bind(this),
            }
        })

        this.instance.getById<DynamicPage>("page").setContent(tabela.component)
    }

    private onCellClick(event: Event<$TableCellClickEventParameters>) {
        let data = event.getParameter("rowBindingContext").getObject()

        this.instance.selected = data as Database.PasswordRecoverys
    }

    private async loadData() {
        let data = await Base_PasswordRecovery_Connections.getAllPending()
        this.instance.getModel("table").setData(data)
    }
}