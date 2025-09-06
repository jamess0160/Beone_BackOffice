import Joi from "joi"
import { joiController } from "root/Utils/joiController"
import { CantinaNamespace } from "../../types"

class Schema {

    public readonly getReports = [
        joiController.validateBody(Joi.object({
            StartDate: Joi.string().required(),
            EndDate: Joi.string().required(),
            PaymentMethod: Joi.string().optional(),
        }))
    ]

    public readonly create = [
        joiController.validateBody(Joi.object({
            ClientName: Joi.string().required(),
            AmountCharged: Joi.number().positive().required(),
            AdicionalItems: Joi.string().optional(),
            PaymentMethod: Joi.string().valid(...Object.values(CantinaNamespace.PaymentMethods)).required(),
            Observation: Joi.string().optional().allow(null),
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