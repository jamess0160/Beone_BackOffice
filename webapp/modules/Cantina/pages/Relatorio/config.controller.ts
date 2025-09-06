import BaseController from "bti_framework/utils/base/BaseController";
import { OnInit } from "./sections/onInit/onInit";
import { ClearAll } from "./sections/actions/clearAll";
import { ValidateDate } from "./sections/fields/validateDate";
import { OnDateRangeChange } from "./sections/fields/onDateRangeChange";
import { Search } from "./sections/actions/search";
import Event from "sap/ui/base/Event";
import { $ComboBoxSelectionChangeEventParameters } from "sap/m/ComboBox";
import ActionSheet from "sap/m/ActionSheet";
import Button from "sap/m/Button";
import { Database } from "bti_framework/utils/Database";
import { EditRow } from "./sections/actions/editRow";
import { DeleteRow } from "./sections/actions/deleteRow";
import { utils } from "bti_framework/utils/Utils/Utils";

export default class RelatorioController extends BaseController {

    private readonly OnInit = new OnInit(this)
    private readonly ClearAll = new ClearAll(this)
    private readonly ValidateDate = new ValidateDate(this)
    private readonly OnDateRangeChange = new OnDateRangeChange(this)
    private readonly Search = new Search(this)
    private readonly EditRow = new EditRow(this)
    private readonly DeleteRow = new DeleteRow(this)

    public selectedRow: Database.SalesAppointments

    public onInit(): void {
        this.OnInit.run()
    }

    public clearAll() {
        this.ClearAll.run()
    }

    public search() {
        this.Search.run()
    }

    public validateDate(type: "start" | "end") {
        this.ValidateDate.run(type)
    }

    public onDateRangeChange(event: Event<$ComboBoxSelectionChangeEventParameters>) {
        this.OnDateRangeChange.run(event)
    }

    public openActions(event: Event) {
        let button = event.getSource() as Button
        this.getById<ActionSheet>("ActionSheet").setVisible(true).openBy(button)
    }

    public editRow() {
        this.EditRow.run()
    }

    public deleteRow() {
        this.DeleteRow.run()
    }

    public moneyFormatter(value = 0) {
        return utils.Formatters.priceFormatter(value)
    }
}
