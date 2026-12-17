import Joi from "joi"
import { joiController } from "root/Utils/joiController"

class Schema {

    public readonly getAll = []

    public readonly searchBooks = [
        joiController.validateQuery(Joi.object({
            Search: Joi.string().optional(),
        }))
    ]

    public readonly create = [
        joiController.validateBody(Joi.object({
            Title: Joi.string().required(),
            AuthorName: Joi.string().required(),
            CategoryDescription: Joi.string().required(),
        }))
    ]

    public readonly update = [
        joiController.validateParams(Joi.object({
            IdBook: Joi.number().integer().positive().required()
        })),
        ...this.create,
    ]

    public readonly remove = [
        joiController.validateParams(Joi.object({
            IdBook: Joi.number().integer().positive().required()
        }))
    ]
}

export const Biblioteca_Books_schema = new Schema()