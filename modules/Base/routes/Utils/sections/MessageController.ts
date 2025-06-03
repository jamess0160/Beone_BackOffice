import { cacheEngine } from "../../Cache/sections/CacheEngine";
import { MessageCache } from "./MessageCache";

export class MessageController {

    private readonly MessageEvents: Record<string, (result: any) => void> = {}

    public async sendMessage<T extends string>(message: string, actions: T[], IdUser: number, type: MessageTypes): Promise<T> {

        await cacheEngine.setProp(MessageCache.cacheKey, IdUser.toString(), <MessageData>{
            type: type,
            message: message,
            actions: actions,
        })

        return new Promise((resolve) => {
            this.MessageEvents[IdUser.toString()] = resolve
        })
    }

    public receiveMessage(IdUser: number, result: string) {
        let userMessageResolve = this.MessageEvents[IdUser.toString()]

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