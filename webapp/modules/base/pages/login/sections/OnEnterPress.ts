import { BaseSection } from "bti_framework/utils/base/BaseSection";
import LoginController from "../config.controller";
import MessageBox from "sap/m/MessageBox";
import { utils } from "bti_framework/utils/Utils/Utils";
import { Base_Users_Connections } from "bti_framework/modules/base/connections/users.connection";

export class OnEnterPress extends BaseSection<LoginController> {

    async run(){
        this.instance.busy = true

        try {
            let { nome, senha } = this.instance.getModel("formData").getData()

            if (!nome || !senha) {
                MessageBox.error("Por favor, preencha todos os campo para continuar o login")
                return
            }

            let data = await Base_Users_Connections.login(nome, senha)
            
            localStorage.setItem("token", data.token)

            location.hash = "#/Base/menu"
            location.reload()

        } catch (error: any) {
            if (error.response?.status === 401) {
                MessageBox.warning(error.response.data.msg)
                return
            }

            utils.HandleError.run(error, "Ocorreu um erro ao fazer o login!")
        
        } finally {
            this.instance.busy = false
        }


        
    }

}

