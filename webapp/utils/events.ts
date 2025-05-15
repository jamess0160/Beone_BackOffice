class Events {

    private _events: EventObject = {
        loginPageLoad: []
    }

    add(eventName: keyof RegisteredEvents, key: string, eventFunction: (data: any) => void) {
        this._events[eventName].push({ key, eventFunction })
    }

    addOnce(eventName: keyof RegisteredEvents, key: string, eventFunction: (data: any) => void) {
        this._events[eventName].push({ key, eventFunction, single: true })
    }

    remove(eventName: keyof RegisteredEvents, key: string) {
        this._events[eventName] = this._events[eventName].filter((item) => item.key !== key)
    }

    fire(eventName: keyof RegisteredEvents, data?: any) {
        this._events[eventName].forEach((item) => {
            item.eventFunction(data)
        })

        this._events[eventName] = this._events[eventName].filter((item) => item.single !== true)
    }
}

export const events = new Events()

type RegisteredEvents = {
    loginPageLoad: string
}

type EventObject = Record<keyof RegisteredEvents, EventConfig[]>

type EventConfig = {
    key: string
    eventFunction: (data?: any) => void
    single?: boolean
}