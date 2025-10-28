import { BaseSection } from "bti_framework/utils/base/BaseSection";
import PermissionsController from "../../config.controller";
import { Base_Permissions_Connections } from "bti_framework/modules/base/connections/permissions.connection";
import { ModuleMenuItem, modulesMenus } from "bti_framework/modules/base/utils/modulesMenus";
import Tree from "sap/m/Tree";

export class OnSearch extends BaseSection<PermissionsController> {

    async run() {

        let selectedUserGroup = Number(this.instance.getModel("forms").getProperty("/IdUserGroup"))

        let PermissionedItems = await Base_Permissions_Connections.getGroupPermissions(selectedUserGroup)

        let allowedKeys = new Set(PermissionedItems.map(p => p.Key))

        let modules = modulesMenus.get()

        let currentData = this.instance.getModel("treeModel").getProperty("/list")

        this.instance.getModel("treeModel").setProperty("/list", modules.map((item) => {
            return {
                ...item,
                selected: allowedKeys.has(item.Key),
                items: item.items.map(item => this.markItem(item, allowedKeys))
            }
        }))

        if (!currentData || currentData.length === 0) {
            this.instance.getById<Tree>("Tree").expandToLevel(10000)
        }
    }

    private markItem<T extends ModuleMenuItem>(item: T, allowedKeys: Set<string>) {
        let selected = allowedKeys.has(item.Key)

        let newItem: any = {
            ...item,
            selected
        }

        if ("items" in item && Array.isArray(item.items)) {
            newItem.items = item.items.map(child => this.markItem(child, allowedKeys))
        }

        return newItem
    }
}