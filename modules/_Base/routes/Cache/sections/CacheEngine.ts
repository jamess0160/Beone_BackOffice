import { Utils } from "root/Utils/Utils"
import { Socket as SocketType } from "socket.io"
import { Logs } from "root/Utils/Logs"
import { baseSocket, CacheRoom } from "../../../socket"

class CacheEngine {
    private cache: Record<string, Record<string, unknown>> = {}
    private events: Record<string, CacheConsummer> = {}

    public getRawProp(type: string, key?: string) {
        let path = key ? `${type}.${key}` : type

        let data = Utils.getNestedValue(path, this.cache)

        return data
    }

    public getProp(type: string, key?: string): unknown | undefined {
        let path = key ? `${type}.${key}` : type

        let data = Utils.getNestedValue(path, this.cache)

        let consummer = this.events[type]

        return consummer.formatGet ? consummer.formatGet(data, key) : data
    }

    public async setProp(type: string, key: string, value: unknown, options?: SetPropOptions) {

        let formattedData = await this.getFormattedSetData(type, key, value, options)

        this.cache = Utils.setNestedValue(`${type}.${key}`, this.cache, formattedData)

        if (options?.sendToSocket !== false) {
            await this.sendToSocket(type, key)
        }
    }

    private getFormattedSetData(type: string, key: string, value: unknown, options?: SetPropOptions) {
        let consumer = this.events[type]

        if (consumer.formatSet && options?.fireFormatter !== false) {
            return this.validatePromise(consumer.formatSet(key, value))
        }

        return this.validatePromise(value)
    }

    private async sendToSocket(type: string, key: string) {

        let { socketKey, value } = await this.getSocketInfo(type, key)

        baseSocket.sendCache(type, socketKey, value)
    }

    private async getSocketInfo(type: string, key: string): Promise<SocketInfo> {
        let consumer = this.events[type]

        let value = this.getProp(type, key)

        if (consumer.formatSocket) {
            return await this.validatePromise(consumer.formatSocket(key, value))
        }

        return {
            socketKey: key,
            value: value
        }
    }

    public async attachConsummer(type: string, consummer: CacheConsummer) {
        this.events[type] = consummer
        this.startCache(type, consummer)
    }

    private async startCache(type: string, consummer: CacheConsummer) {
        try {
            await this.validatePromise(consummer.restoreCacheData())
            await this.fireSocket({ type })
            Logs.insertLog({
                msg: `Cache '${type}' inicializado com sucesso!`
            }, "info")
        } catch (error) {
            Logs.handleError(`Ocorreu um erro ao executar a função 'restoreCacheData' do cache '${type}'`, error)
        }
    }

    private async validatePromise(value: unknown) {
        if (value instanceof Promise) {
            return await value
        }

        return value
    }

    public async fireSocket(cacheRoom: CacheRoom, client?: SocketType) {
        if (!this.cache[cacheRoom.type]) return

        if (cacheRoom.key) {
            this.fireKeySocket(cacheRoom.type, cacheRoom.key, client)
        } else {
            this.fireCompleteSocket(cacheRoom.type, client)
        }
    }

    private async fireKeySocket(type: string, key: string, client?: SocketType) {
        let { socketKey, value } = await this.getSocketInfo(type, key)

        if (!value) return

        baseSocket.sendCacheTo(type, socketKey, value, client)
    }

    private async fireCompleteSocket(type: string, client?: SocketType) {
        let keys = Object.keys(this.cache[type])

        let cacheFormattedData: Record<string, unknown> = {}

        for await (let key of keys) {
            let { socketKey, value } = await this.getSocketInfo(type, key)

            cacheFormattedData[socketKey] = value
        }

        baseSocket.sendTotalCacheTo(type, Object.values(cacheFormattedData), client)
    }
}

export const cacheEngine = new CacheEngine()

export interface CacheConsummer<Formatted = any, Raw = any> {
    restoreCacheData(): unknown
    formatSet?(key: string, value: Raw): MaybePromise<Formatted>
    formatGet?(data: Formatted, key?: string): unknown
    formatSocket?(key: string, value: Formatted | undefined): SocketInfo
}

type MaybePromise<T> = T | Promise<T>

interface SetPropOptions {
    fireFormatter?: boolean
    sendToSocket?: boolean
}

export interface SocketInfo {
    socketKey: string
    value: unknown
}