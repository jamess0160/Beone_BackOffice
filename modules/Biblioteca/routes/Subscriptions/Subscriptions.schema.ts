import Joi from "joi"
import { joiController } from "root/Utils/joiController"

class Schema {

    public readonly getAllActive = []

    public readonly create = [
        joiController.validateBody(Joi.object({
            Name: Joi.string().required(),
            Cellphone: Joi.string().required()
        }))
    ]

    public readonly update = [
        joiController.validateParams(Joi.object({
            IdSubscription: Joi.number().required()
        })),
        joiController.validateBody(Joi.object({
            Name: Joi.string().required(),
            Cellphone: Joi.string().required()
        }))
    ]

    public readonly delete = [
        joiController.validateParams(Joi.object({
            IdSubscription: Joi.number().required()
        }))
    ]

}

export const Biblioteca_Subscriptions_schema = new Schema()