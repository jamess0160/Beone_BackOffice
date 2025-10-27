import { Database } from "bti_framework/utils/Database"
import SimpleForm from "sap/ui/layout/form/SimpleForm"
import JSONModel from "sap/ui/model/json/JSONModel"
import { AddItem } from "./addItem"
import { ClearItems } from "./clearItems"

export class StockItemsFormManager {

    public readonly AddItem = new AddItem(this)
    public readonly ClearItems = new ClearItems(this)

    public itemCount: number = 0

    constructor(
        public readonly form: SimpleForm,
        public readonly formModel: JSONModel,
        public readonly StockItems: Database.StockItems[]
    ) { }
}