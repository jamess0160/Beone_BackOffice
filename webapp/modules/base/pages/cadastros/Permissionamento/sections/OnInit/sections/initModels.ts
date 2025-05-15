import { BaseSection } from "bti_framework/utils/base/BaseSection";
import PermissionsController from "../../../config.controller";
import JSONModel from "sap/ui/model/json/JSONModel";

export class InitModels extends BaseSection<PermissionsController>  {
    
    run(){
        let models = [
            "forms",
            "combos",
            "treeModel"
        ]

        models.forEach((model)=>{
            this.instance.setModel(new JSONModel({}), model)
        })
        
    }

}