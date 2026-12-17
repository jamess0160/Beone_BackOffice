import { BaseSection } from "bti_framework/utils/base/BaseSection";
import MovimentacaoController from "../config.controller";
import MessageBox from "sap/m/MessageBox";
import ComboBox from "sap/m/ComboBox";
import { EmprestimoTypes } from "./types";

export class OnActionChange extends BaseSection<MovimentacaoController> {

    private readonly actionsDictionary: Record<EmprestimoTypes.Formdata['Action'], () => void> = {
        borrow: this.borrowAction.bind(this),
        reserve: this.reserveAction.bind(this),
        cancelReserve: this.cancelReserveAction.bind(this),
        devolution: this.devolutionAction.bind(this),
        finePayment: this.finePaymentAction.bind(this),
    }

    public run() {

        let currentAction = this.instance.getModel("form").getProperty("/Action") as EmprestimoTypes.Formdata['Action']

        let actionFn = this.actionsDictionary[currentAction]

        if (!actionFn) {
            MessageBox.warning(`Action ${currentAction} não encontrada!`)
            return
        }

        actionFn()
        this.clearFields()
    }

    private clearFields() {
        this.instance.getModel("form").setProperty("/IdBook", null)
        this.instance.getModel("form").setProperty("/IdSubscription", null)
    }

    private borrowAction() {
        this.instance.getById<ComboBox>("bookCombo").setVisible(true).setEnabled(true)
        this.instance.getById<ComboBox>("subscriptionCombo").setVisible(true).setEnabled(true)
    }

    private reserveAction() {
        this.instance.getById<ComboBox>("bookCombo").setVisible(true).setEnabled(true)
        this.instance.getById<ComboBox>("subscriptionCombo").setVisible(true).setEnabled(true)
    }

    private cancelReserveAction() {
        this.instance.getById<ComboBox>("bookCombo").setVisible(true).setEnabled(true)
        this.instance.getById<ComboBox>("subscriptionCombo").setVisible(true).setEnabled(true)
    }

    private devolutionAction() {
        this.instance.getById<ComboBox>("bookCombo").setVisible(true).setEnabled(true)
        this.instance.getById<ComboBox>("subscriptionCombo").setVisible(true).setEnabled(false)
    }

    private finePaymentAction() {
        this.instance.getById<ComboBox>("bookCombo").setVisible(false)
        this.instance.getById<ComboBox>("subscriptionCombo").setVisible(true).setEnabled(true)
    }
}