import BaseController from "bti_framework/utils/base/BaseController";
import Event from "sap/ui/base/Event";
import { $IconTabBarSelectEventParameters } from "sap/m/IconTabBar";
import { OnInit } from "./sections/OnInit";
import { LoadMenuTiles } from "./sections/loadMenuTiles";

export default class MenuController extends BaseController {

	secOnInit = new OnInit(this)
	secLoadMenuTiles = new LoadMenuTiles(this)

	public onInit(): void {
		this.secOnInit.run()
	}

	public async onModuleChange(event: Event<$IconTabBarSelectEventParameters>) {
		let selectedModule = event.getParameter("item")
		let menuItems = selectedModule.data("items")

		await this.secLoadMenuTiles.run(menuItems)
	}
}
