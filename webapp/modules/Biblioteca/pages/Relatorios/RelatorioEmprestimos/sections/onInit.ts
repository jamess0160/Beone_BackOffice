import { BaseSection } from "bti_framework/utils/base/BaseSection";
import RelatorioEmprestimosController from "../config.controller";
import { utils } from "bti_framework/utils/Utils/Utils";
import { Biblioteca_Books_Connections } from "bti_framework/modules/Biblioteca/connections/Books.connection";
import JSONModel from "sap/ui/model/json/JSONModel";
import { controlsController } from "bti_framework/Frame/controls/controlsController";
import DynamicPage from "sap/f/DynamicPage";

export class OnInit extends BaseSection<RelatorioEmprestimosController> {
    public run() {
        this.createModels()
        this.loadCombos()
        this.renderTable()
    }

    private createModels() {
        this.instance.setModel(new JSONModel({}), "form")
        this.instance.setModel(new JSONModel({}), "combos")
        this.instance.setModel(new JSONModel([]), "table")
    }

    private async loadCombos() {
        try {
            this.instance.getModel("combos").setData(await utils.resolvePromiseObj({
                Books: Biblioteca_Books_Connections.getAllActive()
            }))
        } catch (error) {
            utils.HandleError.run(error, "Ocorreu um erro ao carregar os combos!")
        }
    }

    private async renderTable() {
        let table = await controlsController.renderTable({
            config: {
                id: "relatorio_emprestimos",
                title: "Emprestimos",
            },
            columns: [
                { label: "ID", path: "IdBookBorrow" },
                { label: "Livro", path: "BookTitle" },
                { label: "Membro", path: "MemberName" },
                { label: "Data de emprestimo", path: "BorrowDate", formatter: utils.Formatters.dateTimeFormatter },
                { label: "Data prevista de devolução", path: "EstimatedReturnDate", formatter: utils.Formatters.dateTimeFormatter },
                { label: "Data de devolução", path: "ReturnDate", formatter: utils.Formatters.dateTimeFormatter },
            ],
            data: this.instance.getModel("table"),
        })

        this.instance.getById<DynamicPage>("page").setContent(table.component)
    }
}