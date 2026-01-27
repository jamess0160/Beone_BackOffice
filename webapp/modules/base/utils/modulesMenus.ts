
export class ModulesMenuProxy {

    private itens: ModulesMenus[] = []

    private pushEvents: (() => unknown)[] = []

    get(): ModulesMenus[] {
        return structuredClone(this.itens.sort((a, b) => a.Position - b.Position))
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
    Name: string
    Position: number
    Icon: string
    Key: string
    Items: ModuleMenuItem[]
}

export type ModuleMenuItem = IMenuItem & ({ Url: string } | { Items: ModuleMenuItem[] } | {})

interface IMenuItem {
    Name: string
    Icon: string
    Key: string
    InternalPermissions?: IMenuItem[]
    ShowOnMenu?: boolean
    Description?: string
}