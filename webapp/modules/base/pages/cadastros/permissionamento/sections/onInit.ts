import { BaseSection } from "bti_framework/utils/base/BaseSection";
import PermissionsController from "../config.controller";
import JSONModel from "sap/ui/model/json/JSONModel";
import { utils } from "bti_framework/utils/Utils/Utils";
import { base_UserGroups_Connections } from "bti_framework/modules/base/connections/userGroups.connections";

export class OnInit extends BaseSection<PermissionsController> {

    public run() {
        this.createModels()
        this.loadCombos()
    }

    private createModels() {
        this.instance.setModel(new JSONModel({}), "forms")
        this.instance.setModel(new JSONModel({}), "combos")
        this.instance.setModel(new JSONModel({}), "treeModel")
    }

    private async loadCombos() {
        try {
            this.instance.getModel("combos").setData(await utils.resolvePromiseObj({
                UserGroups: base_UserGroups_Connections.getAllActive()
            }))
        } catch (error) {
            utils.HandleError.run(error, "Ocorreu um erro ao carregar os combos!")
        }
    }

}