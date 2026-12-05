import { BaseSection } from "bti_framework/utils/base/BaseSection";
import LoginController from "../../config.controller";
import { events } from "bti_framework/utils/events";
import Input from "sap/m/Input";

export class onAfterRendering extends BaseSection<LoginController> {

	public run() {
		this.disableMobileKeyboardCorrections()
		events.fire("loginPageLoad")
	}

	private disableMobileKeyboardCorrections() {
		const dom = (this.instance.byId("loginInput") as Input)?.getFocusDomRef()
		if (!dom) return

		dom.setAttribute("autocapitalize", "none")
		dom.setAttribute("autocorrect", "off")
		dom.setAttribute("spellcheck", "false")
	}
}
