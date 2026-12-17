import winston from "winston";
import 'winston-daily-rotate-file'

const caminhoLogs = `${process.cwd()}/Logs/`

const RotineLoggers: Record<string, winston.Logger> = {}

const CacheLoggers: Record<string, winston.Logger> = {}

const Loggers: Record<string, winston.Logger> = {}

export namespace Logs {

    export function insertLog(newLog: Log, tipo: Types = Types.info) {

        if (!Loggers[tipo]) Loggers[tipo] = createLogger(tipo)

        Loggers[tipo].log({
            level: tipo,
            message: JSON.stringify(newLog)
        })
    }

    export function insertRotineLog(newLog: Log, name: string) {

        let key = `rotines/${name}`

        if (!RotineLoggers[key]) {
            RotineLoggers[key] = createLogger(key, name)
        }

        RotineLoggers[key].log({
            level: name,
            message: JSON.stringify(newLog)
        })
    }

    export function insertCacheLog(newLog: Log, name: string) {

        let key = `cache/${name}`

        if (!CacheLoggers[key]) {
            CacheLoggers[key] = createLogger(key, name)
        }

        CacheLoggers[key].log({
            level: name,
            message: JSON.stringify(newLog)
        })
    }

    export function handleError(msg: string, error: any, data?: any, options?: HandleErrorOptions) {
        let type: Types = error instanceof APIError && error.status === 406 ? Types.userError : Types.error

        Logs.insertLog({
            msg: msg,
            errorMessage: error.toString(),
            stack: error.stack?.split("\n"),
            fullError: error,
            data: data,
        }, options?.checkUserError !== false ? type : Types.error)
    }

    export enum Types {
        info = "info",
        device = "device",
        error = "error",
        userError = "userError",
        tacktime = "tacktime",
        popUp = "popUp",
        untracked = "untracked",
        knex = "knex",
        axios = "axios",
        cache = "cache",
    }

    function createLogger(path: string, level: string = path) {
        return winston.createLogger({
            level: level,
            levels: { [level]: 0 },
            format: winston.format.combine(
                winston.format.timestamp(),
                winston.format.json(),
                winston.format.printf((info) => {
                    return JSON.stringify({
                        level: info.level,
                        timestamp: new Date(info.timestamp).toLocaleString("pt-br"),
                        message: JSON.parse(info.message),
                    }, null, 2)
                })
            ),
            transports: new winston.transports.DailyRotateFile({ filename: `${caminhoLogs}/${path}/%DATE%.${level}.log`, level: level, datePattern: "YYYY-MM-DD", maxFiles: 7 })
        })
    }
}

interface Log {
    msg: string
    rota?: string
    methodo?: string
    user_id?: number
    stack?: string[]
    data?: any
    fullError?: any
    errorMessage?: string
}

interface HandleErrorOptions {
    checkUserError: boolean
}

export class APIError {
    msg: BTIErrorOptions['msg']
    status: BTIErrorOptions['status']
    data: BTIErrorOptions['data']
    type?: BTIErrorOptions['type']
    userErrorData?: BTIErrorOptions['userErrorData']

    constructor(options: BTIErrorOptions) {

        if (!options.msg) throw new Error("APIError inicializado sem MSG")

        this.msg = options.msg
        this.status = options.status
        this.data = options.data
        this.type = options.type
        this.userErrorData = options.userErrorData
    }
}

interface BTIErrorOptions {
    msg: string,
    status: number,
    type?: "warning" | "information" | "success"
    data?: any
    userErrorData?: any[]
}