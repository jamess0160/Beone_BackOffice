import { BaseSection } from "bti_framework/utils/base/BaseSection";
import AppController from "../../config.controller";
import Control from "sap/ui/core/Control";
import { events } from "bti_framework/utils/events";
import { Base_Users_Connections } from "bti_framework/modules/base/connections/users.connection";
import { UserSelf } from "bti_framework/modules/base/connections/users.connection";
import JSONModel from "sap/ui/model/json/JSONModel";
import { utils } from "bti_framework/utils/Utils/Utils";
import { modulesMenus } from "bti_framework/modules/base/utils/modulesMenus";

export class ConfigView extends BaseSection<AppController> {

    async run() {
        this.instance.getView().addStyleClass("sapUiSizeCompact")

        this.configEvents()
        this.configRoutes()
        await this.setSideMenuData()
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

    private async setSideMenuData() {
        modulesMenus.onPush(() => this.setSideMenuData())

        this.instance.getModel("menu_lateral").setData(modulesMenus.get())
    }

    private async loadUserData(): Promise<void> {
        try {
            this.instance.busy = true
            let user = await Base_Users_Connections.getSelf()

            this.instance.ChangePassword.checkPassword(user.Password)
            this.getDefaultModel("dadosUsuario").setData(user)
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

    public getUserData() {
        return new Promise<UserSelf>((resolve) => {
            let user: UserSelf = this.getDefaultModel("dadosUsuario").getData()

            if (user.IdUser) {
                resolve(user)
            }

            let interval = setInterval(() => {
                let user: UserSelf = this.getDefaultModel("dadosUsuario").getData()

                if (user.IdUser) {
                    resolve(user)
                    clearInterval(interval)
                }
            })
        })
    }

    public getDefaultModel(modelName: string) {
        return this.instance.getOwnerComponent().getModel(modelName) as JSONModel
    }
}