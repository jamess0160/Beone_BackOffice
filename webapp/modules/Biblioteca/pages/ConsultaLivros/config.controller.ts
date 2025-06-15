import BaseController from "bti_framework/utils/base/BaseController";
import { OnInit } from "./sections/onInit/onInit";
import { SearchBook } from "./sections/searchBook";

export default class ConsultaLivrosController extends BaseController {

    public readonly SearchBook = new SearchBook(this)
    private readonly OnInit = new OnInit(this)

    public onInit(): void {
        this.OnInit.run()
    }

    public searchBook(): void {
        this.SearchBook.run()
    }
}
