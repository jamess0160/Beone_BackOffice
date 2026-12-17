import { BaseSection } from "bti_framework/utils/base/BaseSection";
import { StockItemsFormManager } from "./formManager";
import Label from "sap/m/Label";
import UI5Element from "sap/ui/core/Element";
import StepInput from "sap/m/StepInput";

export class ClearItems extends BaseSection<StockItemsFormManager> {

    public run() {
        let formContent = this.instance.form.removeAllContent()

        let labelGroups = this.generateLabelGroups(formContent)

        let filteredGroups = labelGroups.filter((item) => {
            return item.some((item) => item instanceof StepInput) === false
        }).flat()

        filteredGroups.forEach((item) => {
            this.instance.form.addContent(item)
        })

        this.instance.itemCount = 0
    }

    private generateLabelGroups(formContent: UI5Element[]) {
        return formContent.reduce<Array<UI5Element[]>>((old, item) => {

            if (item instanceof Label) {
                old.push([item])
            } else {
                let lastItem = old.at(-1)
                lastItem.push(item)
            }

            return old
        }, [])
    }
}