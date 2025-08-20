import { BaseSection } from "bti_framework/utils/base/BaseSection";
import { Socket } from "bti_framework/utils/socket";
import AppController from "../../config.controller";
import { utils } from "bti_framework/utils/Utils/Utils";
import { Base_Utils_Connections } from "bti_framework/modules/base/connections/utils.connection";

export class SocketMessages extends BaseSection<AppController> {

    private readonly cacheKey = "Messages"

    private readonly MessagetTypes: Record<MessageTypes, MessageCallBack> = {
        "default": this.defaultMessage,
    }

    public async run() {

        let MessageKey = axios.defaults.headers.common['Messagekey'] as string

        Socket.observeCacheKey<MessageData>(this.cacheKey, MessageKey, async (data) => {
            try {
                let messageCallBack = this.MessagetTypes[data.type]

                if (!messageCallBack) {
                    throw new Error(`MessageType "${data.type}" não encontrado!`)
                }

                let result = await messageCallBack.call(this, data)

                await Base_Utils_Connections.sendResultMessage(result)

            } catch (error) {
                utils.HandleError.run(error, "Ocorreu um erro no processamento de mensagens do cache")
            }
        })
    }

    private defaultMessage(data: MessageData) {
        return utils.asyncMessageBox("information", data.message, {
            actions: data.actions
        })
    }
}

//#region Interfaces / Types 

type MessageTypes = "default"

type MessageCallBack = (data: MessageData) => Promise<string>

interface MessageData {
    type: MessageTypes
    message: string
    actions: string[]
}

//#endregion