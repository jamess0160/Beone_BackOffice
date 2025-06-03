import { Request, Response } from "express"
import { cacheEngine } from "../Cache/sections/CacheEngine"
import { MessageCache } from "./sections/MessageCache"
import { messageController } from "./sections/MessageController"

class Controller {

    constructor() {
        cacheEngine.attachConsummer(MessageCache.cacheKey, new MessageCache())
    }

    receiveResultMessage = async (req: Request, res: Response) => {
        res.json(await messageController.receiveMessage(res.locals.user_id, req.body.Result))
    }
}

export const Base_Utils_controller = new Controller()