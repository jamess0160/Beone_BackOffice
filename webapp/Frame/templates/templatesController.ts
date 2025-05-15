import { FragmentReturn } from "../BaseFragment";
import { FrameComponents } from "../frameComponents";
import { ICadastro } from "./Cadastros/config.controller";

class TemplatesController extends FrameComponents {

    public renderRegister(params: ICadastro['params']) {
        return this.loadComponent("bti_framework.Frame.templates.Cadastros", params) as Promise<FragmentReturn<ICadastro>>
    }
}

export const templatesController = new TemplatesController()