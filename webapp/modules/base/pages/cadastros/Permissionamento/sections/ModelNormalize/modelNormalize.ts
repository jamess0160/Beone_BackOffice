import { BaseSection } from "bti_framework/utils/base/BaseSection";
import PermissionsController from "../../config.controller";
import { CustomPermissionItems } from "bti_framework/modules/base/connections/permissionItems.connections";


export class ModelNormalize extends BaseSection<PermissionsController>  {

    run(){
        let data = this.instance.getModel("treeModel").getProperty("/list") as CustomPermissionItems[]
        
        data.forEach(page => this.selectChildren(page))

        this.instance.getModel("treeModel").setProperty("/list", data)
    }

    private selectChildren (node: CustomPermissionItems){
        if (node.selected) {
            node.node.forEach(child => {
                child.selected = true
                this.selectChildren(child) 
            })
        }
    }


}