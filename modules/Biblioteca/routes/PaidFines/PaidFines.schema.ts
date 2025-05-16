import Joi from "joi"
import { joiController } from "root/Utils/joiController"

class Schema {

    public readonly getAllUnpaid = []

    public readonly create = [
        joiController.validateBody(Joi.object({
            IdUser: Joi.number().integer().positive().required(),
            IdBookBorrow: Joi.number().integer().positive().required(),
            FineValue: Joi.number().required()
        }))
    ]

    public readonly update = [
        joiController.validateParams(Joi.object({
            IdPaidFine: Joi.number().integer().positive().required()
        })),
        ...this.create
    ]

}

export const Biblioteca_PaidFines_schema = new Schema()