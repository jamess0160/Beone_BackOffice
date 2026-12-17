import UIComponent from "sap/ui/core/UIComponent";
import Model from "sap/ui/model/Model";
import ResourceModel from "sap/ui/model/resource/ResourceModel";
import ResourceBundle from "sap/base/i18n/ResourceBundle";
import Router from "sap/ui/core/routing/Router";
import JSONModel from "sap/ui/model/json/JSONModel";
import UI5Element from "sap/ui/core/Element";
import Controller from "sap/ui/core/mvc/Controller";
import { UserSelf } from "bti_framework/modules/base/connections/users.connection";

export default abstract class BaseController extends Controller {

	public getRouter(): Router {
		return UIComponent.getRouterFor(this);
	}

	public getResourceBundle(): ResourceBundle | Promise<ResourceBundle> {
		const oModel = this.getOwnerComponent().getModel("i18n") as ResourceModel;
		return oModel.getResourceBundle();
	}

	public getModel(sName?: string) {
		let model = this.getView().getModel(sName) as JSONModel
		return model;
	}

	public setModel(oModel: Model, sName?: string): BaseController {
		this.getView().setModel(oModel, sName);
		return this;
	}

	public getUserData() {
		return new Promise<UserSelf>((resolve) => {
			let user: UserSelf = this.getDefaultModel("dadosUsuario").getData()

			if (user.IdUser) {
				resolve(user)
			}

			let interval = setInterval(() => {
				let user: UserSelf = this.getDefaultModel("dadosUsuario").getData()

				if (user.IdUser) {
					resolve(user)
					clearInterval(interval)
				}
			})
		})
	}

	public getAllComponent<T extends UI5Element>(control: new () => T, parent?: UI5Element) {
		let components = (parent || this.getView()).findElements(true)

		return components.filter((item) => item instanceof control) as T[]
	}

	public getById<T extends UI5Element>(id: string) {
		return this.byId(id) as T
	}

	public getDefaultModel(modelName: string) {
		return this.getOwnerComponent().getModel(modelName) as JSONModel
	}

	set busy(newValue: boolean) {
		this.getView().setBusy(newValue)
	}
}
