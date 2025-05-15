import { ITabelaPadrao } from "./tabelaPadrao/config.controller";
import { FragmentReturn } from "../BaseFragment";
import { IFormDinamico } from "./FormDinamico/config.controller";
import { FrameComponents } from "../frameComponents";

class ControlsController extends FrameComponents {

    public renderTable(params: ITabelaPadrao['params']) {
        return this.loadComponent("bti_framework.Frame.controls.tabelaPadrao", params) as Promise<FragmentReturn<ITabelaPadrao>>
    }

    public renderDinamycForm(params: IFormDinamico['params']) {
        return this.loadComponent("bti_framework.Frame.controls.FormDinamico", params) as Promise<FragmentReturn<IFormDinamico>>
    }
}

export const controlsController = new ControlsController()