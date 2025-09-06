import { BaseSection } from "bti_framework/utils/base/BaseSection";
import RelatorioEmprestimosController from "../../config.controller";
import { utils } from "bti_framework/utils/Utils/Utils";
import MessageBox from "sap/m/MessageBox";
import { Database } from "bti_framework/utils/Database";
import Dialog from "sap/m/Dialog";
import SimpleForm from "sap/ui/layout/form/SimpleForm";
import Label from "sap/m/Label";
import Input from "sap/m/Input";
import Select from "sap/m/Select";
import Item from "sap/ui/core/Item";
import JSONModel from "sap/ui/model/json/JSONModel";
import Button from "sap/m/Button";
import { Cantina_SalesAppointments_Connection } from "bti_framework/modules/Cantina/connections/SalesAppointments.connection";
import { CantinaNamespace } from "bti_framework/modules/Cantina/types";
import MessageToast from "sap/m/MessageToast";

export class EditRow extends BaseSection<RelatorioEmprestimosController> {

    public async run() {
        try {
            this.instance.busy = true

            if (!this.instance.selectedRow) {
                MessageBox.warning("Selecione uma linha para continuar!")
                return
            }

            let data = await this.getEditData(this.instance.selectedRow)

            if (!data) {
                return
            }

            await Cantina_SalesAppointments_Connection.update(this.instance.selectedRow.IdSalesAppointment, data)

            MessageToast.show("Registro atualizado com sucesso!")

            this.instance.search()

        } catch (error) {
            utils.HandleError.run(error, "Ocorreu um erro ao editar o registro!")
        } finally {
            this.instance.busy = false
        }
    }

    private getEditData(data: Database.SalesAppointments) {
        return new Promise<false | CantinaNamespace.CreateSalesAppointment>((resolve) => {

            let model = new JSONModel(data)

            let dialog = new Dialog({
                title: "Editar registro",
                contentWidth: "30rem",
                content: new SimpleForm({
                    content: [
                        new Label({ text: "Cliente" }),
                        new Input({ value: "{/ClientName}", required: true }),
                        new Label({ text: "Valor cobrado" }),
                        new Input({ value: "{/AmountCharged}", type: "Number", required: true }),

                        new Label({ text: "Itens adicionais" }),
                        new Input({ value: "{/AdicionalItems}" }),

                        new Label({ text: "Forma de pagamento" }),
                        new Select({
                            selectedKey: "{/PaymentMethod}",
                            required: true,
                            items: [
                                new Item({ key: "Pix", text: "Pix" }),
                                new Item({ key: "Dinheiro", text: "Dinheiro" }),
                                new Item({ key: "Divida", text: "Divida" }),
                            ]
                        }),
                        new Label({ text: "Observação" }),
                        new Input({ value: "{/Observation}" }),
                    ]
                }),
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
                        let data = model.getData() as CantinaNamespace.CreateSalesAppointment

                        if (!data.ClientName || !data.AmountCharged || !data.PaymentMethod) {
                            MessageBox.warning("Preencha os campos obrigatórios para continuar!")
                            return
                        }

                        dialog.close()

                        resolve({
                            ClientName: data.ClientName,
                            AmountCharged: data.AmountCharged,
                            AdicionalItems: data.AdicionalItems,
                            PaymentMethod: data.PaymentMethod,
                            Observation: data.Observation,
                        })
                    }
                })
            })

            dialog.open()
            dialog.setModel(model)
        })
    }
}