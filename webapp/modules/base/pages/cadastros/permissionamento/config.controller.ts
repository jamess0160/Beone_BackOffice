import BaseController from "bti_framework/utils/base/BaseController"
import { OnInit } from "./sections/onInit"
import { OnClean } from "./sections/actions/onClean"
import { OnSave } from "./sections/actions/onSave"
import { OnSelection } from "./sections/onSelection"
import Event from "sap/ui/base/Event"
import { $ListBaseSelectionChangeEventParameters } from "sap/m/ListBase"
import { PermissionamentoTypes } from "./sections/types"
import { OnSearch } from "./sections/actions/onSearch"

export default class PermissionsController extends BaseController {

    private readonly OnInit = new OnInit(this)
    private readonly OnSearch = new OnSearch(this)
    private readonly OnClean = new OnClean(this)
    private readonly OnSave = new OnSave(this)
    private readonly OnSelection = new OnSelection(this)

    public onInit() {
        this.OnInit.run()
    }

    public async onSearch() {
        await this.OnSearch.run()
    }

    public onClean() {
        this.OnClean.run()
    }

    public onSelection(event: Event<$ListBaseSelectionChangeEventParameters>) {
        let newState = event.getParameter("selected")
        let listItem = event.getParameter("listItem")
        let data = listItem.getBindingContext("treeModel").getObject() as PermissionamentoTypes.TreeNode

        this.OnSelection.run(newState, data)
    }

    public async onSave() {
        await this.OnSave.run()
    }
}