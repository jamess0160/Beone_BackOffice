import { Cadastro } from "bti_framework/Frame/templates/Cadastros/config.controller"
import Default from "bti_framework/Frame/templates/Cadastros/default.controller"
import IconTabBar from "sap/m/IconTabBar"
import Input from "sap/m/Input"
import MaskInput from "sap/m/MaskInput"

export const subscriptions: Cadastro = {
    childPath: "bti_framework.modules.biblioteca.pages.cadastro.registerData.subscriptions",
    data: {
        title: "Cadastro de Membros",
        description: "Aqui você pode cadastrar novos membros",
        query: {
            id: "IdSubscription",
            get: "/Biblioteca/Subscriptions/all/active",
            post: "/Biblioteca/Subscriptions",
            put: "/Biblioteca/Subscriptions/IdSubscription=",
            delete: "/Biblioteca/Subscriptions/IdSubscription="
        },
        table: {
            title: "Membros",
            columns: [
                { label: "ID", path: "IdSubscription", widthPoints: 0 },
                { label: "Nome", path: "Users/Name" },
                { label: "Telefone", path: "Users/Cellphone" },
            ]
        },
        add: {
            title: "Novo Membro",
            name: "Name",
            ignore: ["IdSubscription"],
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
                    id: "Cellphone",
                    component: MaskInput,
                    label: "Telefone",
                    props: {
                        width: "30rem",
                        type: "Text",
                        maxLength: 255,
                        value: "{campos>/Cellphone}",
                        mask: "(99) 99999-9999"
                    },
                    customData: {
                        required: true,
                        path: "Cellphone"
                    }
                }
            ]
        },
        custom: []
    }
}

export default class Books extends Default {

    navToEdit() {
        this.buttonChange("editar")
        let campos = this.cadastroItemTabela
        let name = this.dadosCadastro.add.name || "name"
        let titulo = `Editar ${campos[name]}`

        this.formFragment.setTitle(titulo)
        this.getModel("campos").setData({
            Name: campos.Users.Name,
            Cellphone: campos.Users.Cellphone,
        });
        this.getById<IconTabBar>("barra").setSelectedKey("adicionar")
    }

}