import Control from "sap/ui/core/Control";
import Fragment from "sap/ui/core/Fragment";
import Controller from "sap/ui/core/mvc/Controller";
import BaseFragment from "./BaseFragment";

export class FrameComponents {

    protected async loadComponent(path: string, params?: Record<string, any>) {

        let instanceController = await Controller.create({
            name: `${path}.config`
        }) as BaseFragment<any>

        if (!instanceController) {
            throw new Error("Fragment não encontrado ou Fragment selecionado não possui um Controller")
        }

        let component = await Fragment.load({
            name: `${path}.index`,
            controller: instanceController
        }) as Control

        if (Array.isArray(component)) {
            throw new Error("O fragment retornar um array de compoentes enquano deveria retornar apenas 1");
        }

        instanceController.onInit_handler(component, params)

        return {
            component,
            ...instanceController.getMethods()
        }
    }
}