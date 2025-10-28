import { BaseSection } from "bti_framework/utils/base/BaseSection";
import PermissionsController from "../config.controller";
import { PermissionamentoTypes } from "./types";

export class OnSelection extends BaseSection<PermissionsController> {

    run(newState: boolean, data: PermissionamentoTypes.TreeNode, splash: boolean = false) {

        if (data.items?.length > 0 && splash === false) {
            this.selectChildren(data.items, newState)
        }

        let parent = this.getParent(data)

        if (!parent) {
            return
        }

        let isAllSelected = parent.items?.every((item) => item.selected)

        parent.selected = isAllSelected

        this.run(isAllSelected, parent, true)
    }

    private selectChildren(nodes: PermissionamentoTypes.TreeNode[], newState: boolean) {
        nodes.forEach((item) => {

            item.selected = newState

            if (item.items?.length > 0) {
                return this.selectChildren(item.items, newState)
            }
        })
    }

    private getParent(data: PermissionamentoTypes.TreeNode, treeData?: PermissionamentoTypes.TreeNode[]): PermissionamentoTypes.TreeNode {

        treeData = treeData || this.instance.getModel("treeModel").getProperty("/list") as PermissionamentoTypes.TreeNode[]

        if (treeData.length === 0) {
            return
        }

        let parent = treeData.find((item) => {

            let itemKeys = item.items?.map((item) => item.Key) || []

            return itemKeys.includes(data.Key)
        })

        if (parent) {
            return parent
        }

        let childs = treeData.flatMap((item) => item.items).filter(Boolean)

        return this.getParent(data, childs)
    }
}