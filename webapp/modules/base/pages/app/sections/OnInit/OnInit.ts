import { BaseSection } from "bti_framework/utils/base/BaseSection";
import AppController from "../../config.controller";
import JSONModel from "sap/ui/model/json/JSONModel";
import { ConfigView } from "./configView";

export class OnInit extends BaseSection<AppController> {

    secConfigView = new ConfigView(this.instance)

    async run() {
        this.initModels()

        await this.configView()
    }

    private initModels() {
        this.instance.setModel(new JSONModel(), "menu_lateral")
        this.instance.setModel(new JSONModel({ version: window.env.enviroment }))
    }

    private async configView() {
        await this.secConfigView.run()
    }
}