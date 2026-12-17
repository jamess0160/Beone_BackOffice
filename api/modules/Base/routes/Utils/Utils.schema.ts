import Joi from "joi"
import { joiController } from "root/Utils/joiController"

class Schema {

    public readonly receiveResultMessage = [
        joiController.validateBody(Joi.object({
            Result: Joi.string().required(),
        }))
    ]
}

export const Base_Utils_schema = new Schema()