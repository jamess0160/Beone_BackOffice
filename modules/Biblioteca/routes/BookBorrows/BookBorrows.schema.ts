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
            IdBookBorrow: Joi.number().integer().positive().required()
        })),
        joiController.validateBody(Joi.object({
            Name: Joi.string().required()
        }))
    ]

    public readonly remove = [
        joiController.validateParams(Joi.object({
            IdBookBorrow: Joi.number().integer().positive().required()
        }))
    ]
}

export const Biblioteca_BookBorrows_schema = new Schema()