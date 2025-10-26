import BaseController from "bti_framework/utils/base/BaseController";
import Page from "sap/m/Page";
import { RegisterData } from "./registerData";
import { templatesController } from "bti_framework/Frame/templates/templatesController";

export default class CadastroUsuarios extends BaseController {
    async onInit() {
        let cadastro = await templatesController.renderRegister({
            listaCadastro: [
                { titulo: "Livros", page: "books", icone: "sap-icon://education" },
                { titulo: "Membros", page: "subscriptions", icone: "sap-icon://employee" },
            ],
            registerData: RegisterData
        })

        this.getById<Page>("page").addContent(cadastro.component)
    }
}