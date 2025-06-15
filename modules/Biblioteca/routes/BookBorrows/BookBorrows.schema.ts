import Joi from "joi"
import { joiController } from "root/Utils/joiController"

class Schema {

    public readonly getLastFromBook = [
        joiController.validateParams(Joi.object({
            IdBook: Joi.number().integer().positive().required(),
        }))
    ]

    public readonly getReport = [
        joiController.validateBody(Joi.object({
            startDate: Joi.string().required(),
            endDate: Joi.string().required(),
            IdsBooks: Joi.array().items(Joi.number().integer().positive()).optional(),
        }))
    ]

    public readonly create = [
        joiController.validateBody(Joi.object({
            IdBook: Joi.number().integer().positive().required(),
            IdSubscription: Joi.number().integer().positive().required(),
        }))
    ]

    public readonly update = [
        joiController.validateParams(Joi.object({
            IdBook: Joi.number().integer().positive().required(),
        }))
    ]
}

export const Biblioteca_BookBorrows_schema = new Schema()