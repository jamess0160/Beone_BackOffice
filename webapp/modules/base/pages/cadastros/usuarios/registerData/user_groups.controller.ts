import { Cadastro } from "bti_framework/Frame/templates/Cadastros/config.controller"
import ComboBox from "sap/m/ComboBox"
import Input from "sap/m/Input"
import Item from "sap/ui/core/Item"

export const user_groups: Cadastro = {
    data: {
        title: "Cadastro de Grupos de Usuários",
        description: "Aqui você pode configurar os Grupos de Usuários cadastrados.",
        query: {
            id: "IdUserGroupName",
            get: "/Base/UserGroupNames/register",
            post: "/Base/UserGroupNames",
            put: "/Base/UserGroupNames/IdUserGroupName=",
            delete: "/Base/UserGroupNames/IdUserGroupName="
        },
        table: {
            title: "Grupos de usuários",
            columns: [
                { label: "ID", path: "IdUserGroupName", widthPoints: 0 },
                { label: "Nome", path: "Name" },
                { label: "Tipo de Grupo", path: "UserGroupTypes/Name" },
            ]
        },
        add: {
            title: "Novo Grupo de Usuário",
            name: "Name",
            ignore: ["IdUserGroupName", "UserGroupTypes"],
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
                    id: "IdUserGroupType",
                    component: ComboBox,
                    label: "Tipo de Grupo",
                    props: {
                        width: "30rem",
                        selectedKey: "{campos>/IdUserGroupType}"
                    },
                    customData: {
                        required: true,
                        path: "IdUserGroupType"
                    },
                    items: {
                        query: "/Base/UserGroupNames/UserGroupTypes",
                        bindingInfo: {
                            template: new Item({ text: "{Name}", key: "{IdUserGroupType}" })
                        }
                    }
                }
            ]
        },
        custom: []
    }
}