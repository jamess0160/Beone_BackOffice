import Joi from "joi"
import { joiController } from "root/Utils/joiController"

class Schema {

    public readonly create = [
        joiController.validateBody(Joi.object({
            IdBook: Joi.number().integer().positive().required(),
            IdSubscription: Joi.number().integer().positive().required(),
        }))
    ]

    public readonly cancel = [
        joiController.validateBody(Joi.object({
            IdBook: Joi.number().integer().positive().required(),
            IdSubscription: Joi.number().integer().positive().required(),
        }))
    ]

    public readonly getReport = [
        joiController.validateBody(Joi.object({
            startDate: Joi.string().required(),
            endDate: Joi.string().required(),
            IdsBooks: Joi.array().items(Joi.number().integer().positive()).optional(),
            IdsSubscriptions: Joi.array().items(Joi.number().integer().positive()).optional(),
        }))
    ]
}

export const Biblioteca_BookReserves_schema = new Schema()