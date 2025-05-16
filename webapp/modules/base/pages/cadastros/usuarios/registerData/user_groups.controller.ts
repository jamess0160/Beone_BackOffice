import { Cadastro } from "bti_framework/Frame/templates/Cadastros/config.controller"
import Input from "sap/m/Input"

export const user_groups: Cadastro = {
    data: {
        title: "Cadastro de Grupos de Usuários",
        description: "Aqui você pode configurar os Grupos de Usuários cadastrados.",
        query: {
            id: "IdUserGroup",
            get: "/Base/UserGroups/all/active",
            post: "/Base/UserGroups",
            put: "/Base/UserGroups/IdUserGroup=",
            delete: "/Base/UserGroups/IdUserGroup="
        },
        table: {
            title: "Grupos de usuários",
            columns: [
                { label: "ID", path: "IdUserGroup", widthPoints: 0 },
                { label: "Nome", path: "Description" }
            ]
        },
        add: {
            title: "Novo Grupo de Usuário",
            name: "Description",
            ignore: ["IdUserGroup"],
            fields: [
                {
                    id: "Description",
                    component: Input,
                    label: "Nome",
                    props: {
                        width: "30rem",
                        value: "{campos>/Description}"
                    },
                    customData: {
                        required: true,
                        path: "Description"
                    }
                }
            ]
        },
        custom: []
    }
}