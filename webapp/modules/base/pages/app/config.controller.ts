import BaseController from "bti_framework/utils/base/BaseController";
import { OnInit } from "./sections/OnInit/OnInit";
import { onUserPress } from './sections/onUserPress'
import { ChangePassword } from "./sections/changePassword";
import Event from "sap/ui/base/Event";
import ActionSheet from "sap/m/ActionSheet";
import { onMenuPress } from "./sections/onMenuPress";

export default class AppController extends BaseController {

	public readonly ChangePassword = new ChangePassword(this)

	private readonly OnInit = new OnInit(this)
	private readonly OnUserPress = new onUserPress(this)
	private readonly OnMenuPress = new onMenuPress(this)

	public actionSheet: ActionSheet | null = null

	public async onInit() {
		await this.OnInit.run()
	}

	public onMenuPress(event: Event) {
		this.OnMenuPress.run(event)
	}

	public async onUserPress() {
		this.OnUserPress.run()
	}
}
