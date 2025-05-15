import { BaseSection } from "bti_framework/utils/base/BaseSection";
import PermissionsController from "../../config.controller";

export class OnClean extends BaseSection<PermissionsController>  {

    run(){
        this.cleanModel()
        this.handleForms()
    }

    private cleanModel(){
        this.instance.getModel("treeModel").setData({list: []})
    }

    private handleForms(){
        this.instance.changeButtonEnabled("savePermissionButton", false)
        this.instance.changeButtonEnabled("cleanPermissionButton", false)
        this.instance.changeButtonEnabled("searchPermissionButton", true)
        this.instance.changeComboEnabled(true)
    }
}   