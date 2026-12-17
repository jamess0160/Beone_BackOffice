import { BaseSection } from "bti_framework/utils/base/BaseSection";
import EstoqueController from "../../config.controller";
import { utils } from "bti_framework/utils/Utils/Utils";
import { Cantina_StockItems_Connection } from "bti_framework/modules/Cantina/connections/StockItems.connection";
import MessageToast from "sap/m/MessageToast";
import { StockItemForm } from "./stockItemForm";

export class AddStockItem extends BaseSection<EstoqueController> {
    private readonly StockItemForm = new StockItemForm(this.instance)

    public async run() {
        try {
            this.instance.busy = true

            let data = await this.StockItemForm.run()

            if (!data) {
                return
            }

            await Cantina_StockItems_Connection.create(data)

            await this.instance.LoadData.run()

            MessageToast.show("Estoque criado com sucesso!")

        } catch (error) {
            utils.HandleError.run(error, "Ocorreu um erro ao adicionar o item!")
        } finally {
            this.instance.busy = false
        }
    }
}