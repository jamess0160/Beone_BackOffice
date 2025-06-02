import Joi from "joi"
import { joiController } from "root/Utils/joiController"

class Schema {

    public readonly create = [
        joiController.validateBody(Joi.object({
            IdBook: Joi.number().integer().positive().required(),
            IdSubscription: Joi.number().integer().positive().required(),
        }))
    ]

    public readonly remove = [
        joiController.validateParams(Joi.object({
            IdBookReserve: Joi.number().integer().positive().required()
        }))
    ]
}

export const Biblioteca_BookReserves_schema = new Schema()