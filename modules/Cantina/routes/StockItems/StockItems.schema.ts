import Joi from "joi"
import { joiController } from "root/Utils/joiController"

class Schema {

    public readonly getToStockControl = []

    public readonly getAll = []

    public readonly getValids = []

    public readonly create = [
        joiController.validateBody(Joi.object({
            Description: Joi.string().required(),
            TotalQuantity: Joi.number().required(),
            UnitySalesValue: Joi.number().required(),
            UnityCost: Joi.number().required(),
        }))
    ]

    public readonly update = [
        joiController.validateParams(Joi.object({
            IdStockItem: Joi.number().integer().positive().required()
        })),
        ...this.create,
    ]

    public readonly expire = [
        joiController.validateParams(Joi.object({
            IdStockItem: Joi.number().integer().positive().required()
        })),
    ]
    public readonly remove = [
        joiController.validateParams(Joi.object({
            IdStockItem: Joi.number().integer().positive().required()
        }))
    ]
}

export const Cantina_StockItems_schema = new Schema()