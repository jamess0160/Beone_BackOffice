
export class MenuCabecalhoProxy {

    private itens: MenuCabecalho[] = []

    private pushEvents: (() => unknown)[] = []

    get(): MenuCabecalho[] {
        return this.itens.sort((a, b) => a.position - b.position)
    }

    push(item: MenuCabecalho) {
        this.itens.push(item)
        this.firePush()
    }

    onPush(fn: () => unknown) {
        this.pushEvents.push(fn)
    }

    private firePush() {
        this.pushEvents.forEach(fn => fn())
    }
}

function singleTon() {

    let instance = window.MenuCabecalhoProxy

    if (!instance) {
        instance = new MenuCabecalhoProxy()
        window.MenuCabecalhoProxy = instance
    }

    return instance
}

export const menuCabecalho = singleTon()

export interface MenuCabecalho {
    name: string
    position: number
    icon: string
    url?: string
    items?: Omit<MenuCabecalho, "position">[]
}