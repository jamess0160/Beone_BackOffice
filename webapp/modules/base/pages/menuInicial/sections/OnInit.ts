import { BaseSection } from "bti_framework/utils/base/BaseSection";
import JSONModel from "sap/ui/model/json/JSONModel";
import MenuController from "../config.controller";
import { menuInicial } from "../src/menuInicial";

export class OnInit extends BaseSection<MenuController> {
	async run() {
		this.initModels()

		await this.instance.secLoadMenuTiles.run(menuInicial.get()[0].items)

		menuInicial.onPush(() => {
			this.instance.getModel("menuInicial").setData(menuInicial.get())
		})
	}

	private initModels() {
		this.instance.setModel(new JSONModel(), "menuTiles")
		this.instance.setModel(new JSONModel(menuInicial.get()), "menuInicial")
	}
}