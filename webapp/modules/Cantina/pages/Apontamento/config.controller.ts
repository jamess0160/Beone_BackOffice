import BaseController from "bti_framework/utils/base/BaseController";
import { OnInit } from "./sections/onInit";
import { Confirm } from "./sections/confirm";
import Event from "sap/ui/base/Event";
import { StockItemsFormManager } from "../../utils/stockItemsForm/formManager";
import { CantinaTypes } from "../../types";
import { ClearForm } from "./sections/clearForm";
import { utils } from "bti_framework/utils/Utils/Utils";

export default class ApontamentoController extends BaseController {

    public readonly defaultForm: Partial<CantinaTypes.CreateSalesAppointment> = {
        StockItems: []
    }

    public itemCount: number = 0

    private readonly OnInit = new OnInit(this)
    private readonly Confirm = new Confirm(this)
    private readonly ClearForm = new ClearForm(this)

    public StockItemsFormManager: StockItemsFormManager

    public onInit(): void {
        this.OnInit.run()
    }

    public clearForm(skipConfirmation: boolean = false) {
        this.ClearForm.run(skipConfirmation)
    }

    public confirm() {
        this.Confirm.run()
    }

    public addItem(event: Event) {
        this.StockItemsFormManager.AddItem.run(event)
    }

    public moneyFormatter(value: string) {
        return utils.Formatters.priceFormatter(Number(value))
    }
}
