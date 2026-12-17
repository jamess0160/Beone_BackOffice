import { class_Base_Permissions_model } from "../../Permissions.model";
import { KnexConnection } from "root/Utils/Connections/Knex/KnexConnection";

export class PostPermissions {

    async run(IdUserGroup: number, SelectedKeys: string[]) {
        return KnexConnection.transaction(async (tx) => {
            const Base_Permissions_model_tx = new class_Base_Permissions_model(tx)

            await Base_Permissions_model_tx.deletaAllFromGroup(IdUserGroup)

            if (SelectedKeys.length === 0) {
                return
            }

            await Base_Permissions_model_tx.create(SelectedKeys.map((item) => {
                return {
                    IdUserGroup: IdUserGroup,
                    Key: item,
                }
            }))
        })
    }
}