import BaseController from "bti_framework/utils/base/BaseController";
import MessageBox from "sap/m/MessageBox";

export default class RelatorioMultasController extends BaseController {

	public onInit(): void {}

	public testeController(): void {
        MessageBox.success("Olá Relatório de multas")
    }
}
