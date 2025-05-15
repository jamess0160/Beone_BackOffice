import { BaseSection } from "bti_framework/utils/base/BaseSection"
import PermissionsController from "../../config.controller"
import MessageToast from "sap/m/MessageToast";
import { base_PermissionItems_Connections, CustomPermissionItems } from "bti_framework/modules/base/connections/permissionItems.connections";
import { utils } from "bti_framework/utils/Utils/Utils";

export class OnSave extends BaseSection<PermissionsController>  {

    async run(){
        let selectedItems = this.getSelectedItems()
        let selectedIdUserGroup = Number(this.instance.getModel("forms").getProperty("/IdUserGroup"))

        if(!selectedItems || !selectedIdUserGroup){
            utils.HandleError.run({selectedIdUserGroup, selectedItems}, "Erro inesperado nos models.")
        }

        let updatedTree = await this.updateTree(selectedIdUserGroup, selectedItems)

        if(!updatedTree){
            return
        }

        this.instance.getModel("treeModel").setData({list: updatedTree})
        MessageToast.show("Alterações salvas!")
    }

    private getSelectedItems() {
        let model = this.instance.getView().getModel("treeModel")
        let treeData = model.getProperty("/list") as CustomPermissionItems[]
    
        let selectedData = this.filterSelectedData(treeData)
        
        return selectedData
    }

    private filterSelectedData(nodes: CustomPermissionItems[]) {
        let selectedItems:CustomPermissionItems[]  = []
        
        nodes.forEach(node => {
            if (node.selected) selectedItems.push(node)
            if (node.node) selectedItems = selectedItems.concat(this.filterSelectedData(node.node))
        })

        return selectedItems
    }

    private async updateTree(IdUserGroup: number,selectedItems: CustomPermissionItems[] ){
        this.instance.busy = true
        try{
            return await base_PermissionItems_Connections.updateTree(IdUserGroup, selectedItems)
        }catch(err){
            utils.HandleError.run(err, "Erro ao atualizar itens de permissionamento.")
        }finally{
            this.instance.busy = false
        }
    }
}

