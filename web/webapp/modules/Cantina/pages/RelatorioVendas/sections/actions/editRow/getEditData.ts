import { BaseSection } from "bti_framework/utils/base/BaseSection";
import MessageBox from "sap/m/MessageBox";
import Dialog from "sap/m/Dialog";
import SimpleForm from "sap/ui/layout/form/SimpleForm";
import Label from "sap/m/Label";
import Input from "sap/m/Input";
import Select from "sap/m/Select";
import Item from "sap/ui/core/Item";
import JSONModel from "sap/ui/model/json/JSONModel";
import Button from "sap/m/Button";
import { CantinaTypes } from "bti_framework/modules/Cantina/types";
import { RelatorioVendasTypes } from "../../type";
import { StockItemsFormManager } from "bti_framework/modules/Cantina/utils/stockItemsForm/formManager";
import RelatorioController from "../../../config.controller";
import { Cantina_StockItems_Connection } from "bti_framework/modules/Cantina/connections/StockItems.connection";
import { Database } from "bti_framework/utils/Database";
import MaskInput from "sap/m/MaskInput";

export class GetEditData extends BaseSection<RelatorioController> {

    private StockItemsFormManager: StockItemsFormManager

    public run({ StockConsumptions, ...data }: RelatorioVendasTypes.ReportData) {
        return new Promise<false | CantinaTypes.CreateSalesAppointment>(async (resolve) => {

            let model = new JSONModel({
                ClientName: data.ClientName,
                ClientCellphone: data.ClientCellphone,
                PaymentMethod: data.PaymentMethod,
                Observation: data.Observation,
                StockItems: StockConsumptions.map((item) => {
                    return {
                        IdStockItem: item.IdStockItem,
                        Quantity: item.Quantity,
                        Price: item.SaleValue,
                    }
                }),
            } satisfies CantinaTypes.CreateSalesAppointment)

            let dialog = new Dialog({
                title: "Editar registro",
                contentWidth: "30rem",
                content: await this.getForm(StockConsumptions, model),
                beginButton: new Button({
                    text: "Cancelar",
                    press: () => {
                        dialog.close()
                        resolve(false)
                    }
                }),
                endButton: new Button({
                    text: "Enviar",
                    press: () => {
                        let data = model.getData() as CantinaTypes.CreateSalesAppointment

                        if (!data.PaymentMethod) {
                            MessageBox.warning("Preencha os campos obrigatórios para continuar!")
                            return
                        }

                        dialog.close()

                        resolve({
                            ClientName: data.ClientName,
                            ClientCellphone: data.ClientCellphone,
                            PaymentMethod: data.PaymentMethod,
                            Observation: data.Observation,
                            StockItems: data.StockItems,
                        })
                    }
                })
            })

            dialog.open()
            dialog.setModel(model)
        })
    }

    private async getForm(stockConsumptions: Database.StockConsumptions[], model: JSONModel) {

        let button = new Button({
            text: "Adicionar item",
            press: (event) => {
                this.StockItemsFormManager.AddItem.run(event)
            }
        })

        let form = new SimpleForm({
            content: [
                new Label({ text: "" }),
                button,
                new Label({ text: "Valor cobrado" }),
                new Input({
                    value: {
                        path: "/AmountCharged",
                        formatter: this.instance.moneyFormatter,
                    },
                    enabled: false,
                }),
                new Label({ text: "Forma de pagamento" }),
                new Select({
                    selectedKey: "{/PaymentMethod}",
                    required: true,
                    items: [
                        new Item({ key: "Pix", text: "Pix" }),
                        new Item({ key: "Dinheiro", text: "Dinheiro" }),
                        new Item({ key: "Credito", text: "Crédito" }),
                        new Item({ key: "Debito", text: "Débito" }),
                        new Item({ key: "Divida", text: "Divida" }),
                    ]
                }),
                new Label({ visible: "{= ${/PaymentMethod} === 'Divida'}", text: "Cliente" }),
                new Input({ visible: "{= ${/PaymentMethod} === 'Divida'}", value: "{/ClientName}", required: true }),
                new Label({ visible: "{= ${/PaymentMethod} === 'Divida'}", text: "Número" }),
                new MaskInput({ visible: "{= ${/PaymentMethod} === 'Divida'}", mask: "(99) 99999-9999", value: "{/ClientCellphone}", required: true }),

                new Label({ text: "Observação" }),
                new Input({ value: "{/Observation}" }),
            ]
        })

        this.StockItemsFormManager = new StockItemsFormManager(form, model, await Cantina_StockItems_Connection.getAll())

        stockConsumptions.forEach(() => {
            button.firePress()
        })

        return form
    }
}