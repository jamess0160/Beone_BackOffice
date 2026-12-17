import Event from "sap/ui/base/Event";
import JSONModel from "sap/ui/model/json/JSONModel";
import Padrao, { JSONCadastro } from "./default.controller";
import IconTabBar from "sap/m/IconTabBar";
import Controller from "sap/ui/core/mvc/Controller";
import StandardListItem from "sap/m/StandardListItem";
import List from "sap/m/List";
import SplitApp from "sap/m/SplitApp";
import SideNavigation from "sap/tnt/SideNavigation";
import NavigationListItem from "sap/tnt/NavigationListItem";

export default class Cadastros extends Padrao {

    defaultParams: Partial<CadastroParams> = {
        config: {
            addButtonTitle: "Adicionar",
            editButtonTitle: "Editar",
            deleteButtonTitle: "Deletar",
            updateButtonTitle: "Atualizar",
            finishButtonTitle: "Finalizar",
            cancelButtonTitle: "Cancelar",
            tableTabTitle: "Dados",
            addTabTitle: "Adicionar",
        }
    }

    async onInit() {
        this.initModels()
        this.init(this.getFirstPage())
    }

    getFirstPage() {
        let [first] = this.getParam("listaCadastro")
        return first.page
    }

    initModels() {
        // Cria o model de configuração do modulo
        this.setModel(new JSONModel(this.getParam("config")), "config")

        // Cria o model para a lista de cadastros e para os campos
        let lista = this.getParam("listaCadastro")
        this.setModel(new JSONModel([
            { icone: "sap-icon://expand", titulo: "Expandir", page: "" },
            ...lista
        ]), "listaCadastro")

        // Cria models para MVC
        this.setModel(new JSONModel(), "telaCadastro")
        this.setModel(new JSONModel(), "tabelaCadastro")
        this.setModel(new JSONModel(), "campos")
    }

    navCadastros(evento: Event<any>) {
        let item = evento.getParameter("item") as NavigationListItem
        let page = item.data("page")

        this.init(page)
    }

    public async init(page: string) {

        if (!page) {
            let side = this.getById<SideNavigation>("SideNavigation")
            side.setExpanded(!side.getExpanded())
        }

        let controlador = await this.pegarFilho(page)

        let funcoes = Object.getPrototypeOf(controlador)

        let ignorar = ["constructor", "getMetadata"]
        Object.getOwnPropertyNames(Object.getPrototypeOf(controlador)).forEach((key) => {
            if (!ignorar.includes(key)) {
                this[key as keyof typeof this] = funcoes[key]
            }
        });

        this.getById<IconTabBar>("barra").setSelectedKey("tabela")

        this.buttonChange("tabela")

        // Vincula a função ao evento de troca de tela
        this.configurarCadastros(page);
    }

    private pegarFilho(page: string) {
        let { childPath } = this.getParam("registerData")[page]

        if (childPath) {
            return Controller.create({
                name: childPath
            })
        }
        return Controller.create({
            name: `bti_framework.Frame.templates.Cadastros.default`
        })
    }

    public navToCadastro_handler = () => this.navToCadastro()

    public navToEdit_handler = () => this.navToEdit()

    public onCellClick_handler = (evento: Event) => this.onCellClick(evento)

    public cancelarOperacao_handler = () => this.cancel()

    public create_handler = () => this.create()

    public update_handler = () => this.update()

    public delete_handler = () => this.delete()
}

//#region Interfaces / Types 

export interface ICadastro {
    params: CadastroParams
    component: SplitApp
}

interface CadastroParams {
    config?: {
        addButtonTitle?: string
        editButtonTitle?: string
        deleteButtonTitle?: string
        updateButtonTitle?: string
        finishButtonTitle?: string
        cancelButtonTitle?: string
        tableTabTitle?: string
        addTabTitle?: string
    }
    listaCadastro: ItemLista[]
    registerData: Record<string, Cadastro>
}

interface ItemLista {
    titulo: string
    icone: string
    page: string
}

export interface Cadastro {
    data: JSONCadastro
    childPath?: string
}

//#endregion