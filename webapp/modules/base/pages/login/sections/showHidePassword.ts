import { BaseSection } from "bti_framework/utils/base/BaseSection";
import LoginController from "../config.controller";
import Event from "sap/ui/base/Event";
import Input from "sap/m/Input";

export class ShowHidePassword extends BaseSection<LoginController> {
    public run(event: Event) {
        let input = event.getSource() as Input

        let model = this.instance.getModel("page")
        let currentValue = Boolean(model.getProperty("/PasswordRevealed"))

        model.setProperty("/PasswordRevealed", !currentValue)
        this.instance.getModel("formData").setProperty("/password", input.getValue())
    }
}