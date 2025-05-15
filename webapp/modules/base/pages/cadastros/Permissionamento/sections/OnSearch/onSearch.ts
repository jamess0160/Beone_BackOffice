import { BaseSection } from "bti_framework/utils/base/BaseSection";
import PermissionsController from "../../config.controller";
import MessageToast from "sap/m/MessageToast";
import { base_PermissionItems_Connections } from "bti_framework/modules/base/connections/permissionItems.connections";
import { utils } from "bti_framework/utils/Utils/Utils";

export class OnSearch extends BaseSection<PermissionsController>  {

    async run(){
        let selectedIdUserGroup = Number(this.instance.getModel("forms").getProperty("/IdUserGroup"))
        if(!selectedIdUserGroup){
            MessageToast.show("Necessário selecionar grupo de usuários.")
            return
        }

        let data = await this.fetchData(selectedIdUserGroup)
        this.instance.getModel("treeModel").setData({list: data})
        this.instance.secModelNormalize.run()
        this.handleForms()
    }


    private fetchData(selectedUserGroup: number){
        this.instance.busy = true
        try{
            return base_PermissionItems_Connections.getTree(selectedUserGroup)
        }catch(err){
            utils.HandleError.run(err, "")
        }finally{
            this.instance.busy = false
        }
    }

    private handleForms(){
        this.instance.changeButtonEnabled("savePermissionButton", true)
        this.instance.changeButtonEnabled("cleanPermissionButton", true)
        //this.instance.changeButtonEnabled("searchPermissionButton", false)
        //this.instance.changeComboEnabled(false)
    }
}