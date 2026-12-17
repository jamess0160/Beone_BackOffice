import { BaseSection } from "bti_framework/utils/base/BaseSection";
import PermissionsController from "../../config.controller";

export class OnClean extends BaseSection<PermissionsController> {

    run() {
        this.instance.getModel("treeModel").setData({ list: [] })
        this.instance.getModel("forms").setData({})
    }
}   