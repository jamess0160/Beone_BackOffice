
export class ModulesMenuProxy {

    private itens: ModulesMenus[] = []

    private pushEvents: (() => unknown)[] = []

    get(): ModulesMenus[] {
        return this.itens.sort((a, b) => a.position - b.position)
    }

    push(item: ModulesMenus) {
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

    let instance = window.MenuProxy

    if (!instance) {
        instance = new ModulesMenuProxy()
        window.MenuProxy = instance
    }

    return instance
}

export const modulesMenus = singleTon()

export interface ModulesMenus {
    name: string
    position: number
    icon: string
    Key: string
    items: ModuleMenuItem[]
}

export type ModuleMenuItem = IMenuItem & ({ url: string } | { items: ModuleMenuItem[] })

interface IMenuItem {
    name: string
    icon: string
    Key: string
    description?: string
}