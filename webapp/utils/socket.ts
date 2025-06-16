import { ManagerOptions, SocketOptions } from "socket.io-client"

const envConfig = globalThis.env.socketConfig

export class SocketConnection {
    public readonly connection

    private rooms: string[] = []
    private cacheRooms: CacheRoom[] = []

    private cacheRoutes: Record<string, string[]> = {}

    protected readonly defaultEvents: Record<string, () => void> = {
        "reload": () => {
            location.reload()
        },
        "connect": () => {
            this.rooms.forEach((item) => this.joinRoom(item))
            this.cacheRooms.forEach((item) => this.joinCacheRoom(item.type, item.key))
        }
    }

    constructor(config: string | Partial<ManagerOptions & SocketOptions> = envConfig) {
        this.connection = io(config)
        this.setDefaultEvents()
    }

    private setDefaultEvents() {
        Object.keys(this.defaultEvents).forEach((event) => {
            let fn = this.defaultEvents[event]
            this.connection.on(event, fn)
        })
    }

    public leaveAllRooms() {
        this.connection.emit("leaveAllRooms")
    }

    public observeCache<T>(type: string, callbacks: ObserveCacheCallbacks<T>) {
        this.joinCacheRoom(type)

        if (!this.cacheRoutes[type]) this.cacheRoutes[type] = []

        if (callbacks.total) {
            let route = `${type}.total`
            this.connection.on(route, callbacks.total)
            this.cacheRoutes[type].push(route)
        }

        if (callbacks.value) {
            let route = `${type}.value`
            this.connection.on(route, callbacks.value)
            this.cacheRoutes[type].push(route)
        }

    }

    public observeCacheKey<T>(type: string, key: string, callback: CacheKeyCallback<T>) {
        let route = `${type}.${key}.value`

        this.joinCacheRoom(type, key)
        this.connection.on(route, callback)

        if (!this.cacheRoutes[type]) this.cacheRoutes[type] = []

        this.cacheRoutes[type].push(route)
    }

    public joinRoom(roomName: string) {
        this.connection.emit("joinRoom", roomName)
        this.rooms.push(roomName)
    }

    private joinCacheRoom(type: string, key?: string) {
        this.connection.emit("joinCacheRoom", { type, key })
        this.cacheRooms.push({ type, key })
    }

    public leaveRoom(roomName: string) {
        this.connection.emit("leaveRoom", roomName)
    }

    private leaveCacheRoom(type: string, key?: string) {
        this.connection.emit("leaveCacheRoom", { type, key })
    }

    public removeCache(type: string) {

        this.leaveRoom(type)

        this.cacheRooms.forEach((item) => {
            if (item.type === type) {
                this.leaveCacheRoom(item.type, item.key)
            }
        })

        this.cacheRooms = this.cacheRooms.filter((item) => item.type !== type)

        if (!this.cacheRoutes[type]) return

        this.cacheRoutes[type].forEach((route) => {
            this.connection.removeListener(route)
        })

        this.cacheRoutes[type] = []
    }
}

export const Socket = new SocketConnection()

//#region Interfaces / Types 

type CacheCallback<T> = (data: CacheCallbackParams<T>) => unknown

export type CacheCallbackParams<T> = { key: string, data: T }

type CacheKeyCallback<T> = (data: T) => unknown

interface ObserveCacheCallbacks<T> {
    total?: CacheCallback<T[]>
    value?: CacheCallback<T>
}

interface CacheRoom {
    type: string
    key?: string
}

//#endregion