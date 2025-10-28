import { BaseSection } from "bti_framework/utils/base/BaseSection";
import LoginController from "../../config.controller";
import JSONModel from "sap/ui/model/json/JSONModel";

export class OnInit extends BaseSection<LoginController> {

	public run() {
		this.initModels()
		localStorage.removeItem("token")
	}

	private async initModels() {
		this.instance.setModel(new JSONModel(), "formData")
		this.instance.setModel(new JSONModel(), "page")
	}
}