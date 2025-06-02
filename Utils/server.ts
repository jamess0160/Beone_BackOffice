import express from 'express'
import cors from 'cors'
import { Logs } from './Logs'
import { modules } from 'root/modules/modules'

class Server {

    readonly app = express()

    private appLoaded = false

    constructor() {
        this.middlewares()
        this.routes()
    }

    private middlewares() {
        this.app.use(express.json())
        this.app.use(cors())
    }

    private async routes() {

        this.app.get("/", (req, res) => {
            res.send("<h1>API BASE Funcionando</h1>")
        })

        this.app.post('/logs', async (req, res) => {
            Logs.insertLog(req.body, Logs.Types.error)

            res.send("Sucesso")
        })

        this.app.use(modules)

        this.appLoaded = true
    }

    public appLoad() {
        return new Promise((resolve) => {
            let interval = setInterval(() => {
                if (this.appLoaded) {
                    clearInterval(interval)
                    resolve(true)
                }
            })
        })
    }
}

export const server = new Server()