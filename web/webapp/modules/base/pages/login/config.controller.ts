import BaseController from "bti_framework/utils/base/BaseController";
import { OnInit } from "./sections/OnInit/OnInit";
import { onAfterRendering } from "./sections/OnAfterRedering/OnAfterRendering";
import { OnEnterPress } from "./sections/OnEnterPress";
import { ShowHidePassword } from "./sections/showHidePassword";
import Event from "sap/ui/base/Event";

export default class LoginController extends BaseController {

	private readonly OnInit = new OnInit(this)
	private readonly OnAfterRendering = new onAfterRendering(this)
	private readonly OnEnterPress = new OnEnterPress(this)
	private readonly ShowHidePassword = new ShowHidePassword(this)

	public onInit() {
		this.OnInit.run()
	}

	public onAfterRendering() {
		this.OnAfterRendering.run()
	}

	public async onEnterPress() {
		this.OnEnterPress.run()
	}

	public showHidePassword(event: Event) {
		this.ShowHidePassword.run(event)
	}
}
