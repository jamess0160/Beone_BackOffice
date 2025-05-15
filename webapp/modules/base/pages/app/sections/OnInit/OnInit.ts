import { BaseSection } from "bti_framework/utils/base/BaseSection";
import AppController from "../../config.controller";
import JSONModel from "sap/ui/model/json/JSONModel";
import { ConfigView } from "./configView";
import { ConfigTimer } from "./configTimer";
import Title from "sap/m/Title";

export class OnInit extends BaseSection<AppController> {

    secConfigView = new ConfigView(this.instance)
    secConfigTimer = new ConfigTimer(this.instance)

    private readonly enableTimer = true

    async run() {
        this.initModels()
        this.configTitle()

        await this.configView()

        if (this.enableTimer) {
            await this.configTimer()
        }
    }

    private initModels() {
        this.instance.setModel(new JSONModel(), "menu_lateral")
        this.instance.setModel(new JSONModel({}))
    }

    private configTitle() {
        let title = this.instance.getById<Title>("title")

        title.setText(`${title.getText()} ${window.env.enviroment}`)
    }

    private async configView() {
        await this.secConfigView.run()
    }

    private async configTimer() {
        await this.secConfigTimer.run()
    }

}