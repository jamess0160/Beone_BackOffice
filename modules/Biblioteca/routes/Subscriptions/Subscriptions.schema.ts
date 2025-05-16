import Joi from "joi"
import { joiController } from "root/Utils/joiController"

class Schema {

    public readonly getAll = []

    public readonly create = [
        joiController.validateBody(Joi.object({
            Name: Joi.string().required()
        }))
    ]

    public readonly update = [
        joiController.validateParams(Joi.object({
            IdSubscription: Joi.number().integer().positive().required()
        })),
        joiController.validateBody(Joi.object({
            Name: Joi.string().required()
        }))
    ]

    public readonly remove = [
        joiController.validateParams(Joi.object({
            IdSubscription: Joi.number().integer().positive().required()
        }))
    ]
}

export const Biblioteca_Subscriptions_schema = new Schema()