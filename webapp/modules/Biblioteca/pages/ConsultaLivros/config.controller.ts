import BaseController from "bti_framework/utils/base/BaseController";
import { OnInit } from "./sections/onInit/onInit";
import { SearchBook } from "./sections/searchBook";
import { ShowReserves } from "./sections/showReserves";
import { reservesText, statusState } from "./sections/formatters";
import Event from "sap/ui/base/Event";
import Control from "sap/ui/core/Control";
import { ConsultaLivrosTypes } from "./sections/types";

export default class ConsultaLivrosController extends BaseController {

    public readonly SearchBook = new SearchBook(this)
    public readonly ShowReserves = new ShowReserves(this)
    private readonly OnInit = new OnInit(this)

    /** Formatters usados na lista mobile do index.view.xml */
    public readonly formatters = { statusState, reservesText }

    public onInit(): void {
        this.OnInit.run()
    }

    public searchBook(): void {
        this.SearchBook.run()
    }

    public showReserves(event: Event): void {
        let row = (event.getSource() as Control).getBindingContext("table")?.getObject() as ConsultaLivrosTypes.TableData
        this.ShowReserves.run(row)
    }
}
