import { Cadastro } from "bti_framework/Frame/templates/Cadastros/config.controller"
import Default, { query } from "bti_framework/Frame/templates/Cadastros/default.controller"
import { Database } from "bti_framework/utils/Database"
import { utils } from "bti_framework/utils/Utils/Utils"
import ComboBox from "sap/m/ComboBox"
import IconTabBar from "sap/m/IconTabBar"
import Input from "sap/m/Input"
import MessageBox from "sap/m/MessageBox"
import Switch from "sap/m/Switch"
import Item from "sap/ui/core/Item"
import Filter from "sap/ui/model/Filter"
import JSONListBinding from "sap/ui/model/json/JSONListBinding"

export const permissionItemsFeatures: Cadastro = {
    childPath: "bti_framework.pages._base.cadastros.BTI.registerData.permissionItemFeatures",
    data: {
        title: "Cadastro de Funcionalidades",
        description: "Aqui você pode configurar as funcionalidades cadastrados.",
        query: {
            id: "IdPermissionItem",
            get: "/_base/PermissionItems/all/active/type=Feature",
            post: "/_base/PermissionItems/type=Feature",
            put: "/_base/PermissionItems/IdPermissionItem=",
            delete: "/_base/PermissionItems/IdPermissionItem="
        },
        table: {
            title: "Funcionalidade",
            columns: [
                { label: "ID", path: "IdPermissionItem", widthPoints: 0 },
                { label: "Nome", path: "Name" },
                { label: "Página", path: "PermissionItems/Name" },
                { label: "Ativo", path: "SystemActive", formatter: (value: number) => value === 1 ? "Ativo" : "Não ativo" }
            ]
        },
        add: {
            title: "Nova funcionalidade",
            name: "Name",
            ignore: ["IdPermissionItem", "PermissionItems", "Type", "Active", "IdPermissionModule"],
            fields: [
                {
                    id: "Name",
                    component: Input,
                    label: "Nome",
                    props: {
                        width: "30rem",
                        value: "{campos>/Name}"
                    },
                    customData: {
                        required: true,
                        path: "Name"
                    }
                },
                {
                    id: "Key",
                    component: Input,
                    label: "URL",
                    props: {
                        width: "30rem",
                        value: "{campos>/Key}"
                    },
                    customData: {
                        required: true,
                        path: "Key"
                    }
                },
                {
                    id: "IdPermissionModule",
                    component: ComboBox,
                    label: "Módulo",
                    props: {
                        width: "30rem",
                        selectedKey: "{campos>/IdPermissionModule}"
                    },
                    items: {
                        bindingInfo: {
                            template: new Item({ text: "{Name}", key: "{IdPermissionItem}" })
                        },
                        query: "/_base/PermissionItems/all/active/type=Module"
                    }
                },
                {
                    id: "IdPermissionItemParent",
                    component: ComboBox,
                    label: "Página",
                    props: {
                        width: "30rem",
                        selectedKey: "{campos>/IdPermissionItemParent}"
                    },
                    customData: {
                        required: true,
                        path: "IdPermissionItemParent"
                    },
                    items: {
                        bindingInfo: {
                            template: new Item({ text: "{Name}", key: "{IdPermissionItem}" })
                        },
                        query: "/_base/PermissionItems/all/active/type=Page"
                    }
                },
                {
                    id: "SystemActive",
                    component: Switch,
                    label: "Ativo",
                    props: {
                        state: "{campos>/SystemActive}",
                        customTextOn: "S",
                        customTextOff: "N"
                    },
                    customData: {
                        path: "SystemActive"
                    }
                },
            ]
        },
        custom: []
    }
}

export default class PermissionFeaturesPageController extends Default {

    async configurarCadastros(pagina: string) {
        this.dadosCadastro = this.getParam("registerData")[pagina].data

        this.getModel("telaCadastro").setData(this.dadosCadastro)

        await this.renderTable(this.dadosCadastro)
        await this.renderAdd(this.dadosCadastro.add)

        //TO DO: Corrigir isso para o novo método de getById do frame

        //let moduleCombo = this.formFragment.getById<ComboBox>("IdPermissionModule") 
        //let pageCombo = this.formFragment.getById<ComboBox>("IdPermissionItemParent")

        // moduleCombo.attachChange(() => {
        //     let key = moduleCombo.getSelectedKey()
        //     if (!key) return

        //     this.handleFilter(key, "IdPermissionItemParent", pageCombo)
        //     let selectedPage = this.getBindingPage(pageCombo, pageCombo.getSelectedKey())
        //     if(!selectedPage) return

        //     if(selectedPage.IdPermissionItemParent !== Number(key)) pageCombo.setSelectedKey("")
        // })

        // pageCombo.attachChange(() => {
        //     let key = pageCombo.getSelectedKey()
        //     if (!key) return

        //     let selectedPage = this.getBindingPage(pageCombo, key)
        //     if(selectedPage) return
        //     moduleCombo.setSelectedKey(selectedPage.IdPermissionItemParent.toString())
        // })
    }

    private getBindingPage(pageCombo: ComboBox, key: string) {
        let binding = pageCombo.getBinding("items") as JSONListBinding
        let pages = binding?.getModel().getProperty(binding.getPath()) as Database.PermissionItems[]
        if (pages.length === 0) return undefined
        return pages.find((permissionItem) => permissionItem.IdPermissionItem === Number(key))
    }

    private handleFilter(value: any, path: string, combo: ComboBox) {
        let binding = combo.getBinding("items") as JSONListBinding
        let filters: Filter = new Filter(path, "EQ", value)
        binding.filter(filters)
    }

    navToCadastro() {
        this.buttonChange("adicionar");
        this.getById<IconTabBar>("barra").setSelectedKey("adicionar")
        this.formFragment.setTitle(this.dadosCadastro.add.title)
    }

    navToTabela() {
        this.buttonChange("tabela");
        this.getById<IconTabBar>("barra").setSelectedKey("tabela");
        this.tabela.clearSelection()
    }

    navToEdit() {
        this.buttonChange("editar")
        let campos = this.cadastroItemTabela
        campos.SystemActive = Boolean(campos?.SystemActive === 1)
        campos.IdPermissionModule = campos.PermissionItems.IdPermissionItemParent

        let name = this.dadosCadastro.add.name || "Name"
        let titulo = `Editar ${campos[name]}`

        this.formFragment.setTitle(titulo)
        this.getModel("campos").setData(campos);
        this.getById<IconTabBar>("barra").setSelectedKey("adicionar")
    }

    async create() {
        let body = this.getModel("campos").getData()

        if (this.checkRequiredFields(body)) {
            MessageBox.warning("Por favor, preencha os campos obrigatórios")
            return
        }

        let validar = this.validateFields(body)
        if (validar.fail) {
            MessageBox.warning(validar.message)
            return
        }

        body = this.fieldClearANDCheckInt(body) as Partial<Database.PermissionItems>
        body.SystemActive = Boolean(body.SystemActive) ? 1 : 0

        delete body.IdPermissionModule


        let query: query = this.tabela.data("query")

        try {
            await axios.post(query.post, body)

            await utils.asyncMessageBox("information", "Registro realizado com sucesso!")
            // this.navToTabela()
            this.getModel("campos").setData(structuredClone(this.defaultForm))
        } catch (error) {
            utils.HandleError.run(error, "Erro ao criar um novo registro")
        }
    }

    async update() {
        // Pega o valor dos campos, verifica os campos obrigatórios e faz a requisição
        let body = this.getModel("campos").getData() //as Partial<Database.PermissionItems>
        body.SystemActive = Boolean(body.SystemActive) ? 1 : 0
        delete body.IdPermissionModule

        let query: query = this.tabela.data("query")
        let id = this.cadastroItemTabela[query.id || "id"]

        if (this.checkRequiredFields(body)) {
            MessageBox.warning("Por favor, preencha os campos obrigatórios")
            return
        }

        let validar = this.validateFields(body)
        if (validar.fail) {
            MessageBox.warning(validar.message)
            return
        }

        body = this.fieldClearANDCheckInt(body)

        try {
            await axios.put(query.put + id, body)

            await utils.asyncMessageBox("information", "Registro atualizado com sucesso!")
            this.navToTabela()
            this.getModel("campos").setData(structuredClone(this.defaultForm))
        } catch (error) {
            utils.HandleError.run(error, "Erro ao atualizar registro")
        }
    }

}