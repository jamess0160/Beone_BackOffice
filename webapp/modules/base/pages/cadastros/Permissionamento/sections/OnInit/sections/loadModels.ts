import { BaseSection } from "bti_framework/utils/base/BaseSection";
import PermissionsController from "../../../config.controller";
import { base_UserGroups_Connections } from "bti_framework/modules/base/connections/userGroups.connections";
import { utils } from "bti_framework/utils/Utils/Utils";

export class LoadModels extends BaseSection<PermissionsController> {

    async run() {
        let userGroups = await this.getUserGroups()
        this.instance.getModel("combos").setProperty("/UserGroups", userGroups)
    }

    private async getUserGroups() {
        try {
            return base_UserGroups_Connections.getAllActive()
        } catch (err) {
            utils.HandleError.run(err, "Erro ao recuperar os grupos de usuários.")
        }

    }

}
