import { BaseSection } from "bti_framework/utils/base/BaseSection";
import LoginController from "../config.controller";

export class ShowHidePassword extends BaseSection<LoginController> {
    public run() {
        let model = this.instance.getModel("page")
        let currentValue = Boolean(model.getProperty("/PasswordRevealed"))
        model.setProperty("/PasswordRevealed", !currentValue)
    }
}