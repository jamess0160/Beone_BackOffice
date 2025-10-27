import { BaseSection } from "bti_framework/utils/base/BaseSection";
import EstoqueController from "../../config.controller";
import { utils } from "bti_framework/utils/Utils/Utils";
import { Cantina_StockItems_Connection } from "bti_framework/modules/Cantina/connections/StockItems.connection";
import MessageToast from "sap/m/MessageToast";
import { StockItemForm } from "./stockItemForm";
import moment from "moment";
import MessageBox from "sap/m/MessageBox";

export class EditStockItem extends BaseSection<EstoqueController> {
    private readonly StockItemForm = new StockItemForm(this.instance)

    public async run() {
        try {
            this.instance.busy = true

            if (!this.instance.selectedRow) {
                MessageBox.warning("Por favor, selecione um item do estoque para continuar!")
            }

            let data = await this.StockItemForm.run({
                Description: this.instance.selectedRow.Description,
                TotalQuantity: this.instance.selectedRow.TotalQuantity,
                UnitySalesValue: this.instance.selectedRow.UnitySalesValue,
                UnityCost: this.instance.selectedRow.UnityCost,
                ExpirationDate: moment(this.instance.selectedRow.ExpirationDate).format("DD/MM/YYYY")
            })

            if (!data) {
                return
            }

            await Cantina_StockItems_Connection.update(this.instance.selectedRow.IdStockItem, data)

            await this.instance.LoadData.run()

            MessageToast.show("Estoque atualizado com sucesso!")

        } catch (error) {
            utils.HandleError.run(error, "Ocorreu um erro ao editar o item!")
        } finally {
            this.instance.busy = false
        }
    }
}