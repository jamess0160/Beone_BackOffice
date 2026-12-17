import { BaseSection } from "bti_framework/utils/base/BaseSection";
import AppController from "../config.controller";
import ActionSheet from "sap/m/ActionSheet";
import Button from "sap/m/Button";

export class onUserPress extends BaseSection<AppController> {

    async run(){
        
        if (this.instance.actionSheet) {
            this.instance.actionSheet.close()
            this.instance.actionSheet = null
            return
        }
        
        let usuario = await this.instance.getUserData()

		let actionSheet = new ActionSheet({
			buttons: [
				new Button({ text: "Troca de senha", icon: "sap-icon://key", press: () => this.changePassWord(usuario.Password) }),
				new Button({ text: "Sair", icon: "sap-icon://visits", press: () => this.exit() })
			]
		}).addStyleClass("sapUiSizeCompact")

        this.instance.actionSheet = actionSheet
		actionSheet.openBy(this.instance.getById<Button>("botaoUsuario"))
    }

    changePassWord(oldPassword: string) {
        this.instance.actionSheet = null
        this.instance.ChangePassword.run(oldPassword, true)
    }

    exit() {
        this.instance.getView().destroy()
        localStorage.clear()
        location.hash = "#/"
        location.reload()
    }
}