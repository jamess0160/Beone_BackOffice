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
            AdicionalItems: Joi.string().required(),
            PaymentMethod: Joi.string().valid(...Object.values(CantinaNamespace.PaymentMethods)).required(),
            Observation: Joi.string().optional(),
        }))
    ]
}

export const Cantina_SalesAppointments_schema = new Schema()