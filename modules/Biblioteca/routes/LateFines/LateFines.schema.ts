import Joi from "joi"
import { joiController } from "root/Utils/joiController"

class Schema {

    public readonly getReport = [
        joiController.validateBody(Joi.object({
            startDate: Joi.string().required(),
            endDate: Joi.string().required(),
            IdsSubscriptions: Joi.array().items(Joi.number().integer().positive()).optional(),
        }))
    ]

    public readonly payFine = [
        joiController.validateBody(Joi.object({
            IdSubscription: Joi.number().integer().positive().required(),
        }))
    ]
}

export const Biblioteca_LateFines_schema = new Schema()