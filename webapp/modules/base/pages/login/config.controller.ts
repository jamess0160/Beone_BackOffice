import BaseController from "bti_framework/utils/base/BaseController";
import { OnInit } from "./sections/OnInit/OnInit";
import { onAfterRendering } from "./sections/OnAfterRedering/OnAfterRendering";
import { OnEnterPress } from "./sections/OnEnterPress";

export default class LoginController extends BaseController {

	secOnInit = new OnInit(this)
	secOnAfterRendering = new onAfterRendering(this)
	secOnEnterPress = new OnEnterPress(this)

	public onInit() {
		this.secOnInit.run()
	}

	public onAfterRendering() {
		this.secOnAfterRendering.run()
	}

	public async onEnterPress() {
		this.secOnEnterPress.run()
	}
}
