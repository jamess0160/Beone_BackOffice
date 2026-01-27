import { BaseSection } from "bti_framework/utils/base/BaseSection";
import Event from "sap/ui/base/Event";
import Button from "sap/m/Button";
import Label from "sap/m/Label";
import ComboBox from "sap/m/ComboBox";
import Item from "sap/ui/core/Item";
import StepInput from "sap/m/StepInput";
import { CantinaTypes } from "bti_framework/modules/Cantina/types";
import { utils } from "bti_framework/utils/Utils/Utils";
import { StockItemsFormManager } from "./formManager";
import Input from "sap/m/Input";

export class AddItem extends BaseSection<StockItemsFormManager> {

    public run(event: Event) {
        let button = event.getSource() as Button
        let path = `/StockItems/${this.instance.itemCount}`

        if (!this.instance.formModel.getProperty(path)) {
            this.instance.formModel.setProperty(path, {})
        }

        this.instance.formModel.bindProperty(`${path}/Price`).attachChange(this.recalculateItensValue.bind(this))

        this.instance.formModel.bindProperty(`${path}/IdStockItem`).attachChange(() => {
            this.recalculatePrice()
            this.recalculateItensValue()
        })

        this.instance.formModel.bindProperty(`${path}/Quantity`).attachChange(this.recalculatePrice.bind(this))

        let buttonIndex = this.instance.form.indexOfContent(button)

        let formItems = this.getFormItems()
        let formContent = this.instance.form.removeAllContent()

        formContent.splice(buttonIndex - 1, 0, ...formItems)

        formContent.forEach((item) => {
            this.instance.form.addContent(item)
        })

        this.instance.itemCount++
    }

    private getFormItems() {
        return [
            new Label({ text: `Item #${this.instance.itemCount + 1}` }),
            new ComboBox({
                required: this.instance.itemCount === 0,
                selectedKey: `{form>/StockItems/${this.instance.itemCount}/IdStockItem}`,
                items: this.instance.StockItems.map((item) => {
                    return new Item({ key: item.IdStockItem.toString(), text: item.Description })
                })
            }).setModel(this.instance.formModel, "form"),
            new StepInput({
                required: this.instance.itemCount === 0,
                min: 0,
                value: `{form>/StockItems/${this.instance.itemCount}/Quantity}`
            }).setModel(this.instance.formModel, "form"),
            new Input({
                required: this.instance.itemCount === 0,
                value: {
                    parts: [
                        { path: `form>/StockItems/${this.instance.itemCount}/Price` },
                        { value: "BRL" }
                    ],
                    type: "sap.ui.model.type.Currency",
                    formatOptions: {
                        showMeasure: true,
                        currencyCode: false
                    }
                },
                placeholder: "Valor"
            }).setModel(this.instance.formModel, "form")
        ]
    }

    private recalculateItensValue() {
        let model = this.instance.formModel
        let items = model.getProperty("/StockItems") as CantinaTypes.StockItems[]

        let comboDic = utils.generateDictionary(this.instance.StockItems, "IdStockItem")

        model.setProperty("/AmountCharged", items.reduce((old, item) => {
            let [stockItem] = comboDic[item.IdStockItem] || []

            if (!stockItem) {
                return old
            }

            return old + item.Price
        }, 0))
    }

    private recalculatePrice() {
        let model = this.instance.formModel
        let items = model.getProperty("/StockItems") as CantinaTypes.StockItems[]

        let comboDic = utils.generateDictionary(this.instance.StockItems, "IdStockItem")

        items.forEach((item, index) => {
            let [stockItem] = comboDic[item.IdStockItem] || []

            if (!stockItem) {
                return
            }

            let price = stockItem.UnitySalesValue * (item.Quantity || 0)

            model.setProperty(`/StockItems/${index}/Price`, price)
        })
    }
}