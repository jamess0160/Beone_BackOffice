import { Socket as SocketType } from "socket.io"
import { APIError, Logs } from "root/Utils/Logs"
import { Utils } from "root/Utils/Utils/Utils"
import { baseSocket, CacheRoom } from "root/modules/Base/socket"

class CacheEngine {
    private cache: Record<string, Record<string, unknown>> = {}
    private events: Record<string, CacheConsummer> = {}

    public getRawProp(type: string, key?: string) {
        let path = key ? `${type}.${key}` : type

        let data = Utils.getNestedValue(path, this.cache)

        return data
    }

    public async getProp(type: string, key?: string): Promise<unknown | undefined> {
        let path = key ? `${type}.${key}` : type
        let consummer = this.events[type]

        if (!consummer) {
            throw new APIError({
                msg: `Cache #${type} não encontrado!`,
                status: 406,
            })
        }

        let data = Utils.getNestedValue(path, this.cache)

        if (consummer.formatGet && !key) {

            let formattedData = await Promise.all(Object.keys(data).map(async (key) => {
                return {
                    key: key,
                    data: await this.validatePromise(consummer?.formatGet?.(data[key], key))
                }
            }))

            return formattedData.reduce<Record<string, any>>((old, { data, key }) => {
                old[key] = data
                return old
            }, {})
        }

        return consummer.formatGet ? consummer.formatGet(data, key) : data
    }

    public async setProp(type: string, key: string, value: unknown, options?: SetPropOptions) {

        Logs.insertLog({
            msg: "Cache SetProp",
            data: { type, key, value, options }
        }, Logs.Types.cache)

        let formattedData = await this.getFormattedSetData(type, key, value, options)

        if (!formattedData) {
            this.cache = Utils.removeNestedValue(`${type}.${key}`, this.cache)
        } else {
            this.cache = Utils.setNestedValue(`${type}.${key}`, this.cache, formattedData)
        }

        if (options?.sendToSocket !== false) {
            await this.fireSocket({ type, key }, undefined, key)
        }
    }

    private getFormattedSetData(type: string, key: string, value: unknown, options?: SetPropOptions) {
        let consumer = this.events[type]

        if (consumer.formatSet && options?.fireFormatter !== false) {
            return this.validatePromise(consumer.formatSet(key, value))
        }

        return this.validatePromise(value)
    }

    private async getSocketInfo(type: string, key: string): Promise<SocketInfo> {
        let consumer = this.events[type]

        let value = await this.getProp(type, key)

        if (consumer.formatSocket) {
            return await this.validatePromise(consumer.formatSocket(key, value))
        }

        return {
            socketKey: key,
            value: value
        }
    }

    public async removeProp(type: string, key: string, options?: SetPropOptions) {
        this.cache = Utils.removeNestedValue(`${type}.${key}`, this.cache)

        if (options?.sendToSocket !== false) {
            await this.fireSocket({ type, key }, undefined, key)
        }
    }

    public attachConsummer(type: string, consummer: CacheConsummer) {
        this.events[type] = consummer
        this.startCache(type, consummer)
    }

    private async startCache(type: string, consummer: CacheConsummer) {
        try {
            await this.validatePromise(consummer.restoreCacheData())
            await this.fireSocket({ type })
            Logs.insertLog({
                msg: `Cache '${type}' inicializado com sucesso!`
            }, Logs.Types.info)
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

    public async fireSocket(cacheRoom: CacheRoom, client?: SocketType, lastKey?: string) {
        if (!this.cache[cacheRoom.type]) return

        this.fireCompleteSocket(cacheRoom.type, client, lastKey)

        if (cacheRoom.key) {
            this.fireKeySocket(cacheRoom.type, cacheRoom.key, client)
        }
    }

    private async fireCompleteSocket(type: string, client?: SocketType, lastKey?: string) {
        let keys = Object.keys(this.cache[type])

        let cacheFormattedData: Record<string, unknown> = {}

        for await (let key of keys) {
            let { socketKey, value } = await this.getSocketInfo(type, key)

            cacheFormattedData[socketKey] = value
        }

        if (lastKey) {
            baseSocket.io.to(type).emit(`${type}.value`, cacheFormattedData[lastKey])
        }

        if (!client) {
            return baseSocket.io.to(type).emit(`${type}.total`, Object.values(cacheFormattedData))
        }

        client.emit(`${type}.total`, Object.values(cacheFormattedData))
    }

    private async fireKeySocket(type: string, key: string, client?: SocketType) {
        let { socketKey, value } = await this.getSocketInfo(type, key)

        if (!value) return

        let room = `${type}.${socketKey}`
        let route = `${type}.${socketKey}.value`

        if (!client) {
            baseSocket.io.to(room).emit(route, value)
            return
        }

        client.emit(route, value)
    }

    public async resetCache(type: string) {
        let consummer = this.events[type]

        if (!consummer) {
            return
        }

        await this.validatePromise(consummer.restoreCacheData())
    }
}

export const cacheEngine = new CacheEngine()

export interface CacheConsummer<Formatted = any, Raw = any> {
    restoreCacheData(): unknown
    formatSet?(key: string, value: Raw): MaybePromise<undefined | Formatted>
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