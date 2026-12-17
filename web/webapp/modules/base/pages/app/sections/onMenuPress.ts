import { BaseSection } from "bti_framework/utils/base/BaseSection";
import AppController from "../config.controller";
import Event from "sap/ui/base/Event";
import Button, { $ButtonPressEventParameters } from "sap/m/Button";
import MenuItem from "sap/m/MenuItem";
import Menu from "sap/m/Menu";
import { ModuleMenuItem } from "bti_framework/modules/base/utils/modulesMenus";

export class onMenuPress extends BaseSection<AppController> {

	run(event: Event<$ButtonPressEventParameters>) {
		let button = event.getSource() as Button
		let items = button.data("items") as ModuleMenuItem[]
		let url = button.data("url") as string

		if (!items) {
			location.href = url
			return
		}

		let menu = new Menu({
			items: items.map((item) => {
				return this.generateItem(item)
			})
		}).addStyleClass("sapUiSizeCompact")

		menu.openBy(button, false)
	}

	private generateItem(item: ModuleMenuItem): MenuItem {

		let menuItem = new MenuItem({
			text: item.Name,
			icon: item.Icon,
		})

		if ('Items' in item) {
			item.Items.forEach(subItem => {
				menuItem.addItem(this.generateItem(subItem))
			});
		} else if ('Url' in item) {
			menuItem.attachPress(() => {
				location.href = item.Url
			})
		}


		return menuItem
	}
}