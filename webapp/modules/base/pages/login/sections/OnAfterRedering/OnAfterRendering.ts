import { BaseSection } from "bti_framework/utils/base/BaseSection";
import LoginController from "../../config.controller";
import { events } from "bti_framework/utils/events";

export class onAfterRendering extends BaseSection<LoginController> {

	public run() {
		events.fire("loginPageLoad")
	}
}