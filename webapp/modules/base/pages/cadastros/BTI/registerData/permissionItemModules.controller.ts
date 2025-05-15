import { Cadastro } from "bti_framework/Frame/templates/Cadastros/config.controller"
import Default, { query } from "bti_framework/Frame/templates/Cadastros/default.controller"
import { Database } from "bti_framework/utils/Database"
import { utils } from "bti_framework/utils/Utils/Utils"
import IconTabBar from "sap/m/IconTabBar"
import Input from "sap/m/Input"
import MessageBox from "sap/m/MessageBox"
import Switch from "sap/m/Switch"

export const permissionItemsModules: Cadastro = {
    childPath: "bti_framework.pages._base.cadastros.BTI.registerData.permissionItemModules",
    data: {
        title: "Cadastro de Módulos",
        description: "Aqui você pode configurar os módulos cadastrados.",
        query: {
            id: "IdPermissionItem",
            get: "/_base/PermissionItems/all/active/type=Module",
            post: "/_base/PermissionItems/type=Module",
            put: "/_base/PermissionItems/IdPermissionItem=",
            delete: "/_base/PermissionItems/IdPermissionItem="
        },
        table: {
            title: "Permissão",
            columns: [
                { label: "ID", path: "IdPermissionItem", widthPoints: 0 },
                { label: "Nome", path: "Name" },
                { label: "Módulo", path: "Key" },
                { label: "Ativo", path: "SystemActive", formatter: (value: number) => value === 1 ? "Ativo" : "Não ativo" }
            ]
        },
        add: {
            title: "Nova permissão",
            name: "Name",
            ignore: ["IdPermissionItem", "Type", "Active"],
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
                    label: "Código",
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

export default class ResourcesController extends Default {

    async configurarCadastros(pagina: string) {
        this.dadosCadastro = this.getParam("registerData")[pagina].data

        this.getModel("telaCadastro").setData(this.dadosCadastro)

        await this.renderTable(this.dadosCadastro)
        await this.renderAdd(this.dadosCadastro.add)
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
        campos.SystemActive = Boolean(campos.SystemActive === 1)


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
        let body = this.getModel("campos").getData() as Partial<Database.PermissionItems>
        body.SystemActive = Boolean(body.SystemActive) ? 1 : 0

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