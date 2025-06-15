import BaseController from "bti_framework/utils/base/BaseController";
import { OnInit } from "./sections/onInit";
import { Confirm } from "./sections/confirm";
import { SearchBookBorrow } from "./sections/searchBookBorrow";
import { OnActionChange } from "./sections/onActionChange";

export default class MovimentacaoController extends BaseController {

    private readonly OnInit = new OnInit(this)
    private readonly Confirm = new Confirm(this)
    private readonly OnActionChange = new OnActionChange(this)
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

    public onActionChange(){
        this.OnActionChange.run()
    }
}
