import { NextFunction, Request, Response } from "express"
import { Utils } from "./Utils"
import { APIError, Logs } from "./Logs"
import { Base_Users_controller } from "root/modules/_Base/routes/Users/Users.controller"

type ExpressPromise = (req: Request, res: Response, next?: NextFunction) => Promise<void>

//  Modulo de async handler
export function AsyncHandler(routeFunction: ExpressPromise, requireToken = true) {

    return async function (req: Request, res: Response, next: NextFunction) {

        try {

            let constants = await Utils.getConstants()

            if (requireToken && Base_Users_controller.acessMiddleware(req, res) === false) {
                return
            }

            routeFunction(req, res, next).catch((error: Error) => {

                if (constants.logs.routeErros) {
                    Logs.handleError(`Ocorreu um erro na rota ${req.originalUrl}`, error, {
                        rota: req.originalUrl,
                        methodo: req.method,
                        user_id: res.locals.user_id,
                        data: req.body,
                    })
                }

                if (res.headersSent) {
                    return
                }

                if (error instanceof APIError) {
                    res.status(error.status).json(error)
                    return
                }

                // Retorna a requisição para o cliente
                res.status(500).json(error.toString())
            })
        } catch (error) {
            console.log(error)
            res.sendStatus(500)
        }
    }
}