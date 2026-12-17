import BaseController from "bti_framework/utils/base/BaseController";
import Event from "sap/ui/base/Event";
import { $IconTabBarSelectEventParameters } from "sap/m/IconTabBar";
import { OnInit } from "./sections/OnInit";
import { LoadMenuTiles } from "./sections/loadMenuTiles";

export default class MenuController extends BaseController {

	private readonly OnInit = new OnInit(this)

	public readonly LoadMenuTiles = new LoadMenuTiles(this)

	public onInit(): void {
		this.OnInit.run()
	}

	public async onModuleChange(event: Event<$IconTabBarSelectEventParameters>) {
		let selectedModule = event.getParameter("item")
		let menuItems = selectedModule.data("items")

		await this.LoadMenuTiles.run(menuItems)
	}
}
