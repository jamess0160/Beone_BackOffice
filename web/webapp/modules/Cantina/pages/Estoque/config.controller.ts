import BaseController from "bti_framework/utils/base/BaseController";
import { OnInit } from "./sections/onInit/onInit";
import { utils } from "bti_framework/utils/Utils/Utils";
import { Database } from "bti_framework/utils/Database";
import { AddStockItem } from "./sections/actions/addStockItem";
import { LoadData } from "./sections/loadData";
import { EditStockItem } from "./sections/actions/editStockItem";
import { DeleteStockItem } from "./sections/actions/deleteStockItem";
import { ExpireStockItem } from "./sections/actions/expireStockItem";

export default class EstoqueController extends BaseController {

    public selectedRow: Database.StockItems

    public readonly LoadData = new LoadData(this)

    private readonly OnInit = new OnInit(this)
    private readonly AddStockItem = new AddStockItem(this)
    private readonly EditStockItem = new EditStockItem(this)
    private readonly ExpireStockItem = new ExpireStockItem(this)
    private readonly DeleteStockItem = new DeleteStockItem(this)

    public onInit() {
        this.OnInit.run()
    }

    public addStockItem() {
        this.AddStockItem.run()
    }

    public editStockItem() {
        this.EditStockItem.run()
    }

    public expireStockItem() {
        this.ExpireStockItem.run()
    }

    public deleteStockItem() {
        this.DeleteStockItem.run()
    }

    public moneyFormatter(value = 0) {
        return utils.Formatters.priceFormatter(value)
    }
}
