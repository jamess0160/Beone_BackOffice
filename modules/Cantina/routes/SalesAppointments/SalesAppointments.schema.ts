import Joi from "joi"
import { joiController } from "root/Utils/joiController"
import { CantinaTypes } from "../../types"

class Schema {

    public readonly getReports = [
        joiController.validateBody(Joi.object({
            StartDate: Joi.string().required(),
            EndDate: Joi.string().required(),
            PaymentMethods: Joi.array().items(Joi.string().valid(...Object.values(CantinaTypes.PaymentMethods))).optional().failover([]),
            StockItems: Joi.array().items(Joi.number().integer().positive()).optional().failover([])
        }))
    ]

    public readonly create = [
        joiController.validateBody(Joi.object({
            ClientName: Joi.string().trim().required(),
            AmountCharged: Joi.number().positive().required().allow(0),
            PaymentMethod: Joi.string().trim().valid(...Object.values(CantinaTypes.PaymentMethods)).required(),
            Observation: Joi.string().trim().optional().allow(null).allow(""),
            StockItems: Joi.array().items(Joi.object({
                IdStockItem: Joi.number().positive().required(),
                Quantity: Joi.number().positive().required(),
            }))
        }))
    ]

    public readonly update = [
        ...this.create,
        joiController.validateParams(Joi.object({
            IdSalesAppointment: Joi.number().positive().required(),
        }))
    ]

    public readonly delete = [
        joiController.validateParams(Joi.object({
            IdSalesAppointment: Joi.number().positive().required(),
        }))
    ]
}

export const Cantina_SalesAppointments_schema = new Schema()