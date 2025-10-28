import { BaseSection } from "bti_framework/utils/base/BaseSection";
import Control from "sap/ui/core/Control";
import { events } from "bti_framework/utils/events";
import { Base_Users_Connections } from "bti_framework/modules/base/connections/users.connection";
import { utils } from "bti_framework/utils/Utils/Utils";
import AppController from "../../config.controller";
import { modulesMenus } from "bti_framework/modules/base/utils/modulesMenus";
import { GetUserModules } from "bti_framework/modules/base/utils/getUserModules";

export class ConfigView extends BaseSection<AppController> {

    private readonly GetUserModules = new GetUserModules()

    async run() {
        this.instance.getView().addStyleClass("sapUiSizeCompact")

        this.configEvents()
        this.configRoutes()

        this.setSideMenuData()
        modulesMenus.onPush(() => this.setSideMenuData())
    }

    private configEvents() {
        events.add("loginPageLoad", "app", () => this.disablePageElements())
    }

    private disablePageElements(): void {
        this.instance.getById<Control>("botaoVoltar").setVisible(false)
        this.instance.getById<Control>("botaoUsuario").setVisible(false)
        this.instance.getById<Control>("header").setVisible(false)
    }

    private configRoutes() {
        let route = this.instance.getRouter().getRouteInfoByHash(location.hash.replace("#", ""))
        let ignoreRoutes = ["login", "recuperarSenha"]

        if (route && ignoreRoutes.includes(route.name) === false) {
            this.loadUserData()
        }
    }

    private async loadUserData(): Promise<void> {
        try {
            this.instance.busy = true
            let user = await Base_Users_Connections.getSelf()

            this.instance.ChangePassword.checkPassword(user.Password)
            this.instance.getDefaultModel("dadosUsuario").setData(user)
        } catch (error: any) {
            if (error.response?.status === 401) {
                await utils.asyncMessageBox("warning", "Por favor, faça login para continuar")
                location.hash = "/"
                location.reload()

                return null
            }

            utils.HandleError.run(error, "Ocorreu um erro ao buscar os dados do usuário")
        } finally {
            this.instance.busy = false
        }
    }

    private async setSideMenuData() {

        let user = await this.instance.getUserData()

        let modules = this.GetUserModules.run(user)

        this.instance.getModel("menu_lateral").setData(modules)
    }
}