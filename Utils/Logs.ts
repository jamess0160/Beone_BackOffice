import winston from "winston";
import 'winston-daily-rotate-file'

const caminhoLogs = `${process.cwd()}/Logs/`

const RotineLoggers: Record<string, winston.Logger> = {}

const CacheLoggers: Record<string, winston.Logger> = {}

const Loggers = {
    info: createLogger("info"),
    error: createLogger("error"),
    userError: createLogger("userError"),
    untracked: createLogger("untracked"),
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

// Modulo de logs, com funções para ler e escrever nos logs, gerenciamento de fila de log
export namespace Logs {

    export function insertLog(newLog: Log, tipo: KeyLogs = "info") {
        Loggers[tipo].log({
            level: tipo,
            message: stringify(newLog)
        })
    }

    export function insertRotineLog(newLog: Log, name: string) {

        let key = `rotines/${name}`

        if (!RotineLoggers[key]) {
            RotineLoggers[key] = createLogger(key, name)
        }

        RotineLoggers[key].log({
            level: name,
            message: stringify(newLog)
        })
    }

    export function insertCacheLog(newLog: Log, name: string) {

        let key = `cache/${name}`

        if (!CacheLoggers[key]) {
            CacheLoggers[key] = createLogger(key, name)
        }

        CacheLoggers[key].log({
            level: name,
            message: stringify(newLog)
        })
    }

    export function handleError(msg: string, error: any, data?: any) {

        let type: KeyLogs = (error instanceof APIError && error.status === 406) ? "userError" : "error"

        if (error.originalError) {
            delete error.originalError
        }

        Logs.insertLog({
            msg: msg,
            errorMessage: error.toString(),
            stack: error.stack?.split("\n"),
            fullError: {
                ...error,
            },
            data: data,
        }, type)
    }

    function stringify(obj: Record<string, any>) {
        let cache: string[] = [];

        let str = JSON.stringify(obj, function (key, value) {
            if (typeof value === "object" && value !== null) {
                if (cache.indexOf(value) !== -1) {
                    return;
                }
                cache.push(value);
            }
            return value;
        });

        return str;
    }
}

export type KeyLogs = keyof typeof Loggers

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

export class APIError {
    msg: string
    status: number
    data: any
    userErrorData?: any[]

    constructor(options: BTIErrorOptions) {

        if (!options.msg) throw new Error("APIError inicializado sem MSG")

        this.msg = options.msg
        this.status = options.status
        this.data = options.data
        this.userErrorData = options.userErrorData
    }
}

interface BTIErrorOptions {
    msg: string,
    status: number,
    data?: any
    userErrorData?: any[]
}