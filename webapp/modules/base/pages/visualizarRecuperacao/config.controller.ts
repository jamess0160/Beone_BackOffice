import BaseController from "bti_framework/utils/base/BaseController";
import { OnInit } from "./sections/onInit";
import { Database } from "bti_framework/utils/Database";
import { ChangeStatus } from "./sections/ChangeStatus";

export default class VisualizarRecuperacaoController extends BaseController {

	selected: Database.PasswordRecoverys | undefined
	secChangeStatus = new ChangeStatus(this)

	public onInit(): void {
		new OnInit(this).run()
	}

	public async changeStatus(status: boolean) {
		this.secChangeStatus.run(status)
	}
}
