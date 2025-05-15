import BaseController from "bti_framework/utils/base/BaseController";
import Page from "sap/m/Page";
import { RegisterData } from "./registerData";
import { templatesController } from "bti_framework/Frame/templates/templatesController";

export default class CadastrosOperacionais extends BaseController {

    async onInit() {
        let cadastro = await templatesController.renderRegister({
            listaCadastro: [
                { titulo: "Empresas", page: "companys" },
                { titulo: "Plantas", page: "plants" },
            ],
            registerData: RegisterData
        })

        this.getById<Page>("page").addContent(cadastro.component)
    }

}