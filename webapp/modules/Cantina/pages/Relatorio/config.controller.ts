import BaseController from "bti_framework/utils/base/BaseController";
import { OnInit } from "./sections/onInit";
import { ClearAll } from "./sections/actions/clearAll";
import { ValidateDate } from "./sections/fields/validateDate";
import { OnDateRangeChange } from "./sections/fields/onDateRangeChange";
import { Search } from "./sections/actions/search";
import Event from "sap/ui/base/Event";
import { $ComboBoxSelectionChangeEventParameters } from "sap/m/ComboBox";

export default class RelatorioController extends BaseController {

    private readonly OnInit = new OnInit(this)
    private readonly ClearAll = new ClearAll(this)
    private readonly ValidateDate = new ValidateDate(this)
    private readonly OnDateRangeChange = new OnDateRangeChange(this)
    private readonly Search = new Search(this)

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
}
