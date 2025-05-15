import { Cadastro } from "bti_framework/Frame/templates/Cadastros/config.controller"
import ComboBox from "sap/m/ComboBox"
import IconTabBar from "sap/m/IconTabBar"
import Input from "sap/m/Input"
import MessageBox from "sap/m/MessageBox"
import Item from "sap/ui/core/Item"
import { Axios } from "axios";
import MultiComboBox from "sap/m/MultiComboBox"
import Default, { query } from "bti_framework/Frame/templates/Cadastros/default.controller"
import { utils } from "bti_framework/utils/Utils/Utils"
import { Base_Users_Connections } from "bti_framework/modules/base/connections/users.connection"

declare const axios: Axios
declare function md5(text: string): string

export const users: Cadastro = {
    childPath: "bti_framework.modules.base.pages.cadastros.usuarios.registerData.users",
    data: {
        title: "Cadastro de Usuários",
        description: "Aqui você pode cadastrar novos usuários para sua empresa.",
        query: {
            id: "IdUser",
            get: "/Base/users/register",
            post: "/Base/users",
            put: "/Base/users/IdUser=",
            delete: "/Base/users/IdUser="
        },
        table: {
            title: "Usuários",
            columns: [
                { label: "ID", path: "IdUser", widthPoints: 0 },
                { label: "Nome", path: "Name" },
                { label: "Login", path: "Login" },
            ]
        },
        add: {
            title: "Novo usuário",
            defaultForm: {
                Pass: "123456"
            },
            name: "Name",
            ignore: ["IdUser"],
            fields: [
                {
                    id: "Name",
                    component: Input,
                    label: "Nome",
                    props: {
                        width: "30rem",
                        type: "Text",
                        maxLength: 255,
                        value: "{campos>/Name}"
                    },
                    customData: {
                        required: true,
                        path: "Name"
                    }
                },
                {
                    id: "Login",
                    component: Input,
                    label: "Login",
                    props: {
                        width: "30rem",
                        type: "Text",
                        maxLength: 255,
                        value: "{campos>/Login}"
                    },
                    customData: {
                        required: true,
                        path: "Login"
                    }
                },
                {
                    id: "Pass",
                    component: Input,
                    label: "Senha",
                    props: {
                        enabled: false,
                        width: "30rem",
                        maxLength: 255,
                        value: "{campos>/Pass}",
                        tooltip: "Senha padrão"
                    }
                },
                {
                    id: "IdCompany",
                    component: ComboBox,
                    label: "Empresa",
                    props: {
                        width: "30rem",
                        selectedKey: "{campos>/IdCompany}"
                    },
                    customData: {
                        required: true,
                        path: "IdCompany"
                    },
                    items: {
                        query: "/Base/Companys/all/active",
                        bindingInfo: {
                            template: new Item({ text: "{Name}", key: "{IdCompany}" })
                        }
                    }
                },
                {
                    id: "IdPlant",
                    component: ComboBox,
                    label: "Planta",
                    props: {
                        width: "30rem",
                        selectedKey: "{campos>/IdPlant}"
                    },
                    customData: {
                        required: true,
                        path: "IdPlant"
                    },
                    items: {
                        query: "/Base/Plants/all/active",
                        bindingInfo: {
                            template: new Item({ text: "{Name}", key: "{IdPlant}" })
                        }
                    }
                },
                {
                    id: "UserGroups",
                    component: MultiComboBox,
                    label: "Grupo",
                    props: {
                        width: "30rem",
                        selectedKeys: "{campos>/UserGroups}"
                    },
                    customData: {
                        required: true,
                        path: "UserGroups"
                    },
                    items: {
                        query: "/Base/UserGroupNames/all/active",
                        bindingInfo: {
                            template: new Item({ text: "{Name}", key: "{IdUserGroupName}" })
                        }
                    }
                },
            ]
        },
        custom: []
    }
}

export default class Usuarios extends Default {

    navToEdit() {
        this.buttonChange("editar")
        let campos = this.cadastroItemTabela
        let name = this.dadosCadastro.add.name || "name"
        let titulo = `Editar ${campos[name]}`

        delete campos.Pass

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

        try {

            if (body.Login) {

                let { exists } = await Base_Users_Connections.checkLogin(body.Login, body.IdCompany)

                if (exists) {
                    return MessageBox.warning("Esse login já está sendo utilizado!")
                }
            }

            body = this.fieldClearANDCheckInt(body)

            let query: query = this.tabela.data("query")

            await axios.post(query.post, body)

            await utils.asyncMessageBox("information", "Registro realizado com sucesso!")
            this.getModel("campos").setData({ ...this.defaultForm })
        } catch (error) {
            utils.HandleError.run(error, "Erro ao criar um novo registro")
        }
    }

    async update() {
        // Pega o valor dos campos, verifica os campos obrigatórios e faz a requisição
        let body = this.getModel("campos").getData()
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

        try {

            if (body.Login) {

                let { exists } = await Base_Users_Connections.checkLogin(body.Login, body.IdCompany)

                if (exists) {
                    return MessageBox.warning("Esse login já está sendo utilizado!")
                }
            }

            body = this.fieldClearANDCheckInt(body)

            await axios.put(query.put + id, body)

            await utils.asyncMessageBox("information", "Registro atualizado com sucesso!")
            this.navToTabela()
            this.getModel("campos").setData({ ...this.defaultForm })
        } catch (error) {
            utils.HandleError.run(error, "Erro ao atualizar registro")
        }
    }

    // Retira os objetos e transforma string em int quando necessário
    fieldClearANDCheckInt(body: any) {
        if (body.LastChange) {
            delete body.LastChange
        }

        body.Pass = body.Pass ? md5(body.Pass) : undefined

        if (!this.dadosCadastro.add.ignore) {
            return body
        }

        this.dadosCadastro.add.ignore.forEach((key) => {
            delete body[key]
        })

        return body
    }
}