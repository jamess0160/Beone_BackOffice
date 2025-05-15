import UIComponent from "sap/ui/core/UIComponent";
import JSONModel from "sap/ui/model/json/JSONModel";
import BindingMode from "sap/ui/model/BindingMode";
import Device from "sap/ui/Device";
import { modulesRoutes } from "./modules";

// @ts-ignore
globalThis.axiosInstance = axios

/**
 * @namespace bti_framework
 */
export default class Component extends UIComponent {
	public static metadata = {
		manifest: "json"
	};

	public init(): void {
		// call the base component's init function
		super.init();

		// create the device model
		this.setModel(this.createDeviceModel(), "device");

		modulesRoutes.forEach((route) => {
			this.getRouter().addRoute(route, null)
		})

		// create the views based on the url/hash
		this.getRouter().initialize();

	}

	private createDeviceModel() {
		const oModel = new JSONModel(Device);
		oModel.setDefaultBindingMode(BindingMode.OneWay);
		return oModel;
	}
}
