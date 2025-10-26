import Joi from "joi"
import { joiController } from "root/Utils/joiController"

class Schema {

    public readonly getAll = []

    public readonly create = [
        joiController.validateBody(Joi.object({
            Description: Joi.string().required(),
            TotalQuantity: Joi.string().required(),
            UnitySalesValue: Joi.string().required(),
            UnityCost: Joi.string().required(),
        }))
    ]

    public readonly update = [
        joiController.validateParams(Joi.object({
            IdStockItem: Joi.number().integer().positive().required()
        })),
        joiController.validateBody(Joi.object({
            Description: Joi.string().required(),
            TotalQuantity: Joi.string().required(),
            UnitySalesValue: Joi.string().required(),
            UnityCost: Joi.string().required(),
        }))
    ]

    public readonly remove = [
        joiController.validateParams(Joi.object({
            IdStockItem: Joi.number().integer().positive().required()
        }))
    ]
}

export const Cantina_StockItems_schema = new Schema()