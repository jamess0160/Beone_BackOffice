import { Base_AcessControl } from './sections/AcessControl.section'
import { Request, Response } from "express"
import { Base_User_model } from './Users.model'
import { Database } from "root/Utils/Database"
import { ValidateLogin } from './sections/GET/validateLogin'
import { GetToRegister } from './sections/GET/getToRegister'
import { GetSelf } from './sections/GET/getSelf'
import { CheckLogin } from './sections/GET/checkLogin'
import { Create } from './sections/POST/create'
import { Update } from './sections/PUT/update'

class Controller {

    private readonly ValidateLogin = new ValidateLogin()
    private readonly GetToRegister = new GetToRegister()
    private readonly GetSelf = new GetSelf()
    private readonly CheckLogin = new CheckLogin()
    private readonly Create = new Create()
    private readonly Update = new Update()

    validateLogin = async (req: Request, res: Response) => {
        let { login, password } = req.params

        res.json(await this.ValidateLogin.run(login, password))
    }

    acessMiddleware = (req: Request, res: Response) => {
        let token = req.headers['authorization']

        if (!token) {
            res.status(401).send()
            return false
        }

        let result = Base_AcessControl.verifyJwtToken(token)

        if (!result) {
            res.status(401).send()
            return false
        }

        res.locals.IdUser = result.id
        res.locals.MessageKey = req.headers['messagekey'] as string

        return true
    }

    getToRegister = async (req: Request, res: Response) => {
        res.json(await this.GetToRegister.run())
    }

    getSelf = async (req: Request, res: Response) => {
        res.json(await this.GetSelf.run(res.locals.IdUser))
    }

    checkLogin = async (req: Request, res: Response) => {
        let { Login } = req.params

        res.json(await this.CheckLogin.run(Login))
    }

    create = async (req: Request, res: Response) => {
        res.json(await this.Create.run(req.body))
    }

    update = async (req: Request, res: Response) => {
        res.json(await this.Update.run(Number(req.params.IdUser), req.body))
    }

    updatePassword = async (req: Request, res: Response) => {
        res.json(await Base_User_model.update(res.locals.IdUser, { Password: req.params.newPassword }))
    }

    delete = async (req: Request, res: Response) => {
        res.json(await Base_User_model.delete(parseInt(req.params.IdUser)))
    }
}

export const Base_Users_controller = new Controller()

export interface UserRegister extends Database.Users {
    UserGroups?: number[]
}