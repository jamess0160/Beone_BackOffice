import moment from "moment";
import { cacheEngine } from "../../Cache/sections/CacheEngine";
import { MessageCache } from "./MessageCache";
import { APIError } from "root/Utils/Logs";

export class MessageController {

    private readonly MessageEvents: Record<string, (result: any) => void> = {}
    private readonly timeout = moment.duration(1, "minute").asMilliseconds()

    public async sendMessage<T extends string>(message: string, actions: T[], IdUser: number, type: MessageTypes): Promise<T> {

        await cacheEngine.setProp(MessageCache.cacheKey, IdUser.toString(), <MessageData>{
            type: type,
            message: message,
            actions: actions,
        })

        return new Promise((resolve, reject) => {
            this.MessageEvents[IdUser.toString()] = resolve

            setTimeout(() => {
                delete this.MessageEvents[IdUser.toString()]

                reject(new APIError({
                    msg: "Excedido o tempo de resposta (timeout)",
                    status: 406,
                }))

            }, this.timeout);
        })
    }

    public receiveMessage(IdUser: number, result: string) {
        let userMessageResolve = this.MessageEvents[IdUser.toString()]

        if (!userMessageResolve) {
            return
        }

        userMessageResolve(result)

        return cacheEngine.removeProp(MessageCache.cacheKey, IdUser.toString())
    }
}

export const messageController = new MessageController()

//#region Interfaces / Types 

type MessageTypes = "default"

interface MessageData {
    type: MessageTypes
    message: string
    actions: string[]
}

//#endregion