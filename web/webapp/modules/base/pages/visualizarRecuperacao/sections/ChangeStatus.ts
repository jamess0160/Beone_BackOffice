import { BaseSection } from "bti_framework/utils/base/BaseSection";
import VisualizarRecuperacaoController from "../config.controller";
import { Base_PasswordRecovery_Connections } from "bti_framework/modules/base/connections/passwordRecovery.connection";
import { utils } from "bti_framework/utils/Utils/Utils";
import MessageBox from "sap/m/MessageBox";
import MessageToast from "sap/m/MessageToast";

export class ChangeStatus extends BaseSection<VisualizarRecuperacaoController> {

    async run(status: boolean){
        if (!this.instance.selected) {
			MessageBox.warning("Selecione um registro para aprovar!")
			return
		}

		let action = await utils.asyncMessageBox("confirm", `Você deseja mesmo ${status ? "aprovar" : "rejeitar"} essa recuperação de senha?`)

		if (action !== "OK") {
			return
		}

        await this.UpdateStatus(this.instance.selected.IdPasswordRecovery, status)
    }  

    private async UpdateStatus(IdPasswordRecovery: number, status: boolean){
        this.instance.busy = true
        
        try {
			await Base_PasswordRecovery_Connections.updateStatus(this.instance.selected.IdPasswordRecovery, status)

			if (status) {
				MessageBox.success("Senha resetada para 123456.", { title: "Registro atualizado com sucesso!" })
			} else {
				MessageToast.show("Registro atualizado com sucesso!")
			}
		} catch (error) {
			utils.HandleError.run(error, "Ocorreu um erro ao atualizar o status!")
		} finally {
			this.instance.busy = false
		}
    }
}