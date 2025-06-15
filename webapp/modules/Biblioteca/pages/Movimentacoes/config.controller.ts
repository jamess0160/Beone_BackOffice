import BaseController from "bti_framework/utils/base/BaseController";
import { OnInit } from "./sections/onInit";
import { Confirm } from "./sections/confirm";
import { SearchBookBorrow } from "./sections/searchBookBorrow";

export default class EmprestimoController extends BaseController {

    private readonly OnInit = new OnInit(this)
    private readonly Confirm = new Confirm(this)
    private readonly SearchBookBorrow = new SearchBookBorrow(this)

    public onInit() {
        this.OnInit.run()
    }

    public confirm() {
        this.Confirm.run()
    }

    public searchBookBorrow() {
        this.SearchBookBorrow.run()
    }

    public clearFields(){
        this.getModel("form").setProperty("/IdBook", null)
        this.getModel("form").setProperty("/IdSubscription", null)
    }
}
