import { BaseSection } from "bti_framework/utils/base/BaseSection";
import PermissionsController from "../config.controller";
import { PermissionamentoTypes } from "./types";

export class OnSelection extends BaseSection<PermissionsController> {

    run(newState: boolean, data: PermissionamentoTypes.TreeNode, splash: boolean = false) {

        if (data.Items?.length > 0 && splash === false) {
            this.selectChildren(data.Items, newState)
        }

        let parent = this.getParent(data)

        if (!parent) {
            return
        }

        let isAllSelected = parent.Items?.every((item) => item.Selected)

        parent.Selected = isAllSelected

        this.run(isAllSelected, parent, true)
    }

    private selectChildren(nodes: PermissionamentoTypes.TreeNode[], newState: boolean) {
        nodes.forEach((item) => {

            item.Selected = newState

            if (item.Items?.length > 0) {
                return this.selectChildren(item.Items, newState)
            }
        })
    }

    private getParent(data: PermissionamentoTypes.TreeNode, treeData?: PermissionamentoTypes.TreeNode[]): PermissionamentoTypes.TreeNode {

        treeData = treeData || this.instance.getModel("treeModel").getProperty("/list") as PermissionamentoTypes.TreeNode[]

        if (treeData.length === 0) {
            return
        }

        let parent = treeData.find((item) => {

            let itemKeys = item.Items?.map((item) => item.Key) || []

            return itemKeys.includes(data.Key)
        })

        if (parent) {
            return parent
        }

        let childs = treeData.flatMap((item) => item.Items).filter(Boolean)

        return this.getParent(data, childs)
    }
}