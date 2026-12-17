import { BaseSection } from "bti_framework/utils/base/BaseSection"
import MessageToast from "sap/m/MessageToast";
import { utils } from "bti_framework/utils/Utils/Utils";
import { Base_Permissions_Connections } from "bti_framework/modules/base/connections/permissions.connection";
import PermissionsController from "../../config.controller";
import { PermissionamentoTypes } from "../types";

export class OnSave extends BaseSection<PermissionsController> {

    async run() {
        try {

            let treeData = this.instance.getModel("treeModel").getProperty("/list") as PermissionamentoTypes.TreeNode[]

            let selectedKeys = this.getSelectedKeys(treeData)

            let selectedIdUserGroup = Number(this.instance.getModel("forms").getProperty("/IdUserGroup"))

            this.instance.busy = true

            await Base_Permissions_Connections.postPermissions(selectedIdUserGroup, selectedKeys)

            this.instance.onSearch()

            MessageToast.show("Alterações salvas!")

        } catch (err) {
            utils.HandleError.run(err, "Erro ao atualizar itens de permissionamento.")
        } finally {
            this.instance.busy = false
        }
    }

    private getSelectedKeys(treeData: PermissionamentoTypes.TreeNode[]): string[] {
        return treeData.reduce<string[]>((old, item) => {

            if (item.Selected) {
                old.push(item.Key)
            }

            if (item.Items) {
                old.push(...this.getSelectedKeys(item.Items))
            }

            return old
        }, [])
    }

}

