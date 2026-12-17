import { BaseSection } from "bti_framework/utils/base/BaseSection";
import MovimentacaoController from "../config.controller";
import { utils } from "bti_framework/utils/Utils/Utils";
import { Biblioteca_Subscriptions_Connections } from "bti_framework/modules/Biblioteca/connections/Subscriptions.connection";
import { Biblioteca_Books_Connections } from "bti_framework/modules/Biblioteca/connections/Books.connection";

export class LoadCombos extends BaseSection<MovimentacaoController> {
    public async run() {
        try {
            this.instance.getModel("combos").setData(await utils.resolvePromiseObj({
                Subscriptions: Biblioteca_Subscriptions_Connections.getAllActive(),
                Books: Biblioteca_Books_Connections.getAllActive(),
            }))
        } catch (error) {
            utils.HandleError.run(error, "Ocorreu um erro ao carregar os combos!")
        }
    }
}
