import { BaseSection } from "bti_framework/utils/base/BaseSection";
import JSONModel from "sap/ui/model/json/JSONModel";
import MenuController from "../config.controller";
import { modulesMenus } from "bti_framework/modules/base/utils/modulesMenus";
import { GetUserModules } from "bti_framework/modules/base/utils/getUserModules";

export class OnInit extends BaseSection<MenuController> {

	private readonly GetUserModules = new GetUserModules()

	public run() {
		this.initModels()
		this.configModulesData()

		modulesMenus.onPush(() => {
			this.configModulesData()
		})
	}

	private initModels() {
		this.instance.setModel(new JSONModel(), "menuTiles")
		this.instance.setModel(new JSONModel(), "menuInicial")
	}

	private async configModulesData() {
		let user = await this.instance.getUserData()
		let modules = this.GetUserModules.run(user).filter((item) => {

			item.Items = item.Items.filter((item) => item.ShowOnMenu !== false)

			return item.Items.length > 0
		})

		this.instance.getModel("menuInicial").setData(modules)

		await this.instance.LoadMenuTiles.run(modules[0].Items)
	}
}