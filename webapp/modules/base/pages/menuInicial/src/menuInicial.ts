
export class MenuInicialProxy {

    private itens: Menu[] = []

    private pushEvents: (() => unknown)[] = []

    get(): Menu[] {
        return this.itens.sort((a, b) => a.position - b.position)
    }

    push(item: Menu) {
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

    let instance = window.MenuInicialProxy

    if (!instance) {
        instance = new MenuInicialProxy()
        window.MenuInicialProxy = instance
    }

    return instance
}

export const menuInicial = singleTon()

interface Menu {
    name: string
    position: number
    icon: string
    items: MenuItem[]
}

export interface MenuItem {
    icone: string
    titulo: string
    descricao: string
    url: string
}