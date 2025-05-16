import Joi from "joi"
import { joiController } from "root/Utils/joiController"

class Schema {

    public readonly create = [
        joiController.validateBody(Joi.object({
            Name: Joi.string().required()
        }))
    ]
    
}

export const Biblioteca_Subscriptions_schema = new Schema()