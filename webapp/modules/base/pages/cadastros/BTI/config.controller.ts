import BaseController from "bti_framework/utils/base/BaseController";
import Page from "sap/m/Page";
import { RegisterData } from "./registerData";
import { templatesController } from "bti_framework/Frame/templates/templatesController";

export default class CadastrosOperacionais extends BaseController {
    onInit(): void {
        this.renderRegisters()
    }

    private async renderRegisters() {
        let cadastro = await templatesController.renderRegister({
            listaCadastro: [
                { page: "permissionItemsModules", titulo: "Módulos" },
                { page: "permissionItemsPages", titulo: "Páginas" },
                { page: "permissionItemsFeatures", titulo: "Funcionalidades" },
            ],
            registerData: RegisterData
        })

        this.getById<Page>("page").addContent(cadastro.component)
    }
}