import { BaseSection } from "bti_framework/utils/base/BaseSection";
import EstoqueController from "../../config.controller";
import { Cantina_StockItems_Connection } from "bti_framework/modules/Cantina/connections/StockItems.connection";
import MessageToast from "sap/m/MessageToast";
import { utils } from "bti_framework/utils/Utils/Utils";
import MessageBox from "sap/m/MessageBox";

export class DeleteStockItem extends BaseSection<EstoqueController> {
    public async run() {
        try {
            this.instance.busy = true

            if (!this.instance.selectedRow) {
                return MessageBox.warning("Por favor, selecione um item do estoque para continuar!")
            }

            let action = await utils.asyncMessageBox("confirm", `Deseja mesmo deletar o item "${this.instance.selectedRow.Description}"?`)

            if (action !== "OK") {
                return
            }

            await Cantina_StockItems_Connection.delete(this.instance.selectedRow.IdStockItem)

            await this.instance.LoadData.run()

            MessageToast.show("Estoque deletado com sucesso!")

        } catch (error) {
            utils.HandleError.run(error, "Ocorreu um erro ao deletar o item!")
        } finally {
            this.instance.busy = false
        }
    }
}