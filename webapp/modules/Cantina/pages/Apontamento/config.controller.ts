import BaseController from "bti_framework/utils/base/BaseController";
import { OnInit } from "./sections/onInit";
import { Confirm } from "./sections/confirm";

export default class ApontamentoController extends BaseController {

    private readonly OnInit = new OnInit(this)
    private readonly Confirm = new Confirm(this)

    public onInit(): void {
        this.OnInit.run()
    }

    public confirm() {
        this.Confirm.run()
    }
}
