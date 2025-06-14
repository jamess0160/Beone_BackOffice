import { BaseSection } from "bti_framework/utils/base/BaseSection";
import JSONModel from "sap/ui/model/json/JSONModel";
import MenuController from "../config.controller";
import { modulesMenus } from "bti_framework/modules/base/utils/modulesMenus";

export class OnInit extends BaseSection<MenuController> {
	async run() {
		this.initModels()

		await this.instance.secLoadMenuTiles.run(modulesMenus.get()[0].items)

		modulesMenus.onPush(() => {
			this.instance.getModel("menuInicial").setData(modulesMenus.get())
		})
	}

	private initModels() {
		this.instance.setModel(new JSONModel(), "menuTiles")
		this.instance.setModel(new JSONModel(modulesMenus.get()), "menuInicial")
	}
}