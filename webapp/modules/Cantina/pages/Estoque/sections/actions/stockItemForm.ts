import { BaseSection } from "bti_framework/utils/base/BaseSection";
import EstoqueController from "../../config.controller";
import { EstoqueTypes } from "../type";
import Dialog from "sap/m/Dialog";
import SimpleForm from "sap/ui/layout/form/SimpleForm";
import Label from "sap/m/Label";
import Input from "sap/m/Input";
import Button from "sap/m/Button";
import MessageBox from "sap/m/MessageBox";
import JSONModel from "sap/ui/model/json/JSONModel";
import DatePicker from "sap/m/DatePicker";

export class StockItemForm extends BaseSection<EstoqueController> {
    public async run(currentData?: EstoqueTypes.SendApiData) {
        return new Promise<EstoqueTypes.SendApiData | false>((resolve) => {
            let dialog = this.getDialog(currentData ? "Edit" : "Add")
            let form = new JSONModel(currentData)

            dialog.setModel(form, "form")

            dialog.setBeginButton(new Button({
                text: "Cancelar",
                press: () => {
                    dialog.close()
                    dialog.destroy()
                    resolve(false)
                }
            }))

            dialog.setEndButton(new Button({
                text: "Enviar",
                press: () => {
                    let data = this.validateForm(form.getData())

                    if (!data) {
                        return
                    }

                    resolve(data)
                    dialog.close()
                    dialog.destroy()
                }
            }))

            dialog.open()
        })
    }

    private getDialog(type: "Add" | "Edit") {
        return new Dialog({
            title: type === "Add" ? "Novo item" : "Editar item",
            content: new SimpleForm({
                content: [
                    new Label({ text: "Descrição" }),
                    new Input({ required: true, value: "{form>/Description}", enabled: type === "Add" }),
                    new Label({ text: "Quantidade" }),
                    new Input({ required: true, value: "{form>/TotalQuantity}", type: "Number" }),
                    new Label({ text: "Valor de venda" }),
                    new Input({ required: true, value: "{form>/UnitySalesValue}", type: "Number" }),
                    new Label({ text: "Custo unitário" }),
                    new Input({ required: true, value: "{form>/UnityCost}", type: "Number" }),
                    new Label({ text: "Data de expiração" }),
                    new DatePicker({ value: "{form>/ExpirationDate}", displayFormat: "dd/MM/YYYY", valueFormat: "YYYY-MM-dd" }),
                ]
            }),
        })
    }

    private validateForm(data: Record<string, any>): EstoqueTypes.SendApiData | false {

        let validation = data.Description && data.TotalQuantity && data.UnitySalesValue && data.UnityCost

        if (!validation) {
            MessageBox.warning("Por favor, preencha todos os campos para continuar!")
            return false
        }

        return {
            Description: data.Description,
            TotalQuantity: data.TotalQuantity,
            UnitySalesValue: data.UnitySalesValue,
            UnityCost: data.UnityCost,
            ExpirationDate: data.ExpirationDate
        }
    }
}