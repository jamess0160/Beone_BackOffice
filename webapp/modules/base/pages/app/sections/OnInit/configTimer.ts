import { BaseSection } from "bti_framework/utils/base/BaseSection";
import AppController from "../../config.controller";
import { Base_serverTime } from "bti_framework/modules/base/connections/serverTime.connection";
import Text from "sap/m/Text";
import { utils } from "bti_framework/utils/Utils/Utils";

export class ConfigTimer extends BaseSection<AppController> {
    async run() {
        this.handleServerTime(await this.fetchServerTime())

        setInterval(() => { this.renderServerTime() }, 1000)
    }

    private async fetchServerTime() {
        try {
            let requestStartTime = Date.now()
            let serverTime = await Base_serverTime.get()
            let networkLatency = Date.now() - requestStartTime

            return (serverTime + networkLatency)
        } catch (err) {
            utils.HandleError.run(err, "Ocorreu um erro resgatando o tempo do servidor.")
        }
    }

    private handleServerTime(date: number) {
        let localTime = Date.now()
        let timeDiff = date - localTime

        this.instance.getModel().setProperty("/rawServerTime", { timeDiff, date })
    }

    private renderServerTime() {
        let data = this.instance.getModel().getProperty("/rawServerTime")

        let currentDate = Date.now() + data.timeDiff

        this.instance.getModel().setProperty("/serverTime", new Date(currentDate).toLocaleString())
    }
}