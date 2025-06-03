import { BaseSection } from "bti_framework/utils/base/BaseSection";
import AppController from "../../config.controller";
import JSONModel from "sap/ui/model/json/JSONModel";
import { ConfigView } from "./configView";
import { SocketMessages } from "./socketMessage";

export class OnInit extends BaseSection<AppController> {

    private readonly ConfigView = new ConfigView(this.instance)
    private readonly SocketMessages = new SocketMessages(this.instance)

    async run() {
        this.SocketMessages.run()

        this.initModels()

        await this.configView()
    }

    private initModels() {
        this.instance.setModel(new JSONModel(), "menu_lateral")
        this.instance.setModel(new JSONModel({ version: window.env.enviroment }))
    }

    private async configView() {
        await this.ConfigView.run()
    }
}