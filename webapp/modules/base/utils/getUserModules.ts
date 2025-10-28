import { UserSelf } from "../connections/users.connection";
import { ModuleMenuItem, ModulesMenus, modulesMenus } from "./modulesMenus";

export class GetUserModules {
    public run(user: UserSelf) {
        let modules = modulesMenus.get()

        if (user.IdUser === 1) {
            return modules
        }

        let allowedKeys = new Set(user.permissions.map((item) => item.Key))

        return this.filterModules(modules, allowedKeys)
    }

    private filterModules(modules: ModulesMenus[], allowedKeys: Set<string>): ModulesMenus[] {
        return modules.filter((item) => {

            item.items = this.filterMenuItems(item.items, allowedKeys)

            return item.items.length !== 0
        })
    }

    private filterMenuItems(items: ModuleMenuItem[], allowedKeys: Set<string>): ModuleMenuItem[] {
        return items.filter((item) => {

            if ('items' in item) {
                item.items = this.filterMenuItems(item.items, allowedKeys)
                return item.items.length > 0
            }

            return allowedKeys.has(item.Key)
        })
    }
}