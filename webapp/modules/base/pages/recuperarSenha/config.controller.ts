import { Base_PasswordRecoveryConnections } from "bti_framework/modules/base/connections/passwordRecovery.connection";
import { utils } from "bti_framework/utils/Utils/Utils";
import BaseController from "bti_framework/utils/base/BaseController";
import { events } from "bti_framework/utils/events";
import Input from "sap/m/Input";

export default class RecuperarSenhaController extends BaseController {

	onAfterRendering(): void {
		events.fire("loginPageLoad")
	}

	public resetPassword() {
		utils.tryCatch(async () => {
			let login = this.getById<Input>("user_login").getValue()
			await Base_PasswordRecoveryConnections.create(login)
			this.busy = false

			await utils.asyncMessageBox("success", "Pedido de recuperação de senha enviado com sucesso!")
			location.hash = "#/"
		}, {
			busyControl: this.getView(),
			errorMessage: "Ocorreu um erro ao enviar a recuperação de senha!"
		})
	}
}
