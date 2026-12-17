import MessageBox from "sap/m/MessageBox"
import Dialog from "sap/m/Dialog"
import Button from "sap/m/Button"
import { BaseSection } from "bti_framework/utils/base/BaseSection"
import { Utils } from "../Utils"
import { controlsController } from "bti_framework/Frame/controls/controlsController"

export class HandleError extends BaseSection<Utils> {

    private errorOnScreen = false

    public async run(error: any, title: string, silent?: boolean) {
        console.error(title, error)

        if (axiosInstance.isAxiosError(error) === false) {
            this.logError(error, title)
            return this.showError("error", title, silent)
        }

        if (error.message === "Network Error") {
            return this.showError("error", "Não foi possível se conectar com o Servidor.", silent)
        }

        if (error.response.status === 406) {
            return this.showDetailError(error.response.data)
        }

        this.logError(error, title)

        if (error.response.status === 401) {
            await this.showError("warning", "Sem permissão para acessar essas informações!", silent)
            location.hash = "#/menu"
            location.reload()
            return
        }

        await this.showError("error", title, silent)
    }

    private logError(error: any, title: string) {
        axios.post("/logs", {
            type: `Log navegador: ${title}`,
            msg: error.toString(),
            stack: error.stack?.split("\n"),
            hash: location.hash,
            data: error.response?.data
        }).catch(() => { })
    }

    private async showError(errorType: keyof MessageBox, errorMessage: string, silent?: boolean) {
        if (silent || this.errorOnScreen) {
            return
        }

        this.errorOnScreen = true

        let message = errorType === "warning" ? errorMessage + "\n\n" + new Date().toLocaleString('pt-br') : errorMessage

        await this.instance.asyncMessageBox(errorType, message)
        this.errorOnScreen = false
    }

    private async showDetailError(errorData: ApiErrorData) {

        let type = errorData.type ? errorData.type : "warning"

        if (!errorData.userErrorData) {
            return this.showError(type, errorData.msg, false)
        }

        this.errorOnScreen = true

        let action = await this.instance.asyncMessageBox(type, errorData.msg + "\n\n" + new Date().toLocaleString('pt-br'), {
            actions: ["Detalhes", "OK"],
            emphasizedAction: "OK"
        })
        this.errorOnScreen = false

        if (action === "OK") {
            return
        }

        let keys = Array.from(new Set(errorData.userErrorData.flatMap((item) => Object.keys(item))))

        let table = await controlsController.renderTable({
            config: {
                id: "errorDetail",
                title: "Items",
            },
            columns: keys.map((item) => {
                return { label: item, path: item }
            }),
            data: errorData.userErrorData
        })

        let dialog = new Dialog({
            title: "Detalhes",
            content: table.component,
            beginButton: new Button({
                text: "Fechar",
                press: () => dialog.close()
            })
        })

        dialog.open()
    }
}

interface ApiErrorData {
    msg: string
    type?: "warning" | "information" | "success"
    userErrorData: any[]
}