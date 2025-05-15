import { BaseSection } from "bti_framework/utils/base/BaseSection";
import PermissionsController from "../../config.controller";
import { InitModels } from "./sections/initModels";
import { LoadModels } from "./sections/loadModels";

export class OnInit extends BaseSection<PermissionsController>  {

    secInitiModels = new InitModels(this.instance)
    secLoadModels = new LoadModels(this.instance)

    run(){
        this.secInitiModels.run()
        this.secLoadModels.run()
    }

}