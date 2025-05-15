import BaseController from "bti_framework/utils/base/BaseController"
import { OnInit } from "./sections/OnInit/onInit"
import { OnSearch } from "./sections/OnSearch/onSearch"
import { OnClean } from "./sections/OnClean/onClean"
import { OnSave } from "./sections/OnSave/onSave"
import Button from "sap/m/Button"
import ComboBox from "sap/m/ComboBox"
import { ModelNormalize } from "./sections/ModelNormalize/modelNormalize"

export default class PermissionsController extends BaseController {

    secOnInit = new OnInit(this)
    secOnSearch = new OnSearch(this)
    secOnClean = new OnClean(this)
    secOnSave = new OnSave(this)
    secModelNormalize= new ModelNormalize(this)
    //secOnSelection
    
    public onInit() {
        this.secOnInit.run()
    }

    public async onSearch(){
        await this.secOnSearch.run()
    }

    public onClean(){
        this.secOnClean.run()
    }

    public onSelection(){
        this.secModelNormalize.run()
    }

    public async onSave(){
        await this.secOnSave.run()
    }

    public formatSelected(permissions: any) {
        return Array.isArray(permissions) && permissions.length > 0;
    }

    public changeButtonEnabled(buttonId:string, value: boolean){
        let button = this.getById<Button>(buttonId)
        if(button){
            button.setEnabled(value)
        }
    }

    public changeComboEnabled(value: boolean){
        let combo = this.getById<ComboBox>("userGroupCombo")
        combo.setEnabled(value)
    }
}