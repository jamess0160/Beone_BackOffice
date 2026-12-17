import BaseController from "bti_framework/utils/base/BaseController";
import Page from "sap/m/Page";
import { RegisterData } from "./registerData";
import { templatesController } from "bti_framework/Frame/templates/templatesController";

export default class CadastroUsuarios extends BaseController {
    async onInit() {
        let cadastro = await templatesController.renderRegister({
            listaCadastro: [
                { titulo: "Grupos de usuário", page: "user_groups", icone: "sap-icon://company-view" },
                { titulo: "Usuários", page: "users", icone: "sap-icon://add-employee" },
            ],
            registerData: RegisterData
        })

        this.getById<Page>("page").addContent(cadastro.component)
    }
}