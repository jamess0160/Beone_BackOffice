import { Cadastro } from "bti_framework/Frame/templates/Cadastros/config.controller"
import Input from "sap/m/Input"

export const plants: Cadastro = {
    data: {
        title: "Cadastro de Plantas",
        description: "Aqui você pode configurar as plantas cadastrados.",
        query: {
            id: "IdPlant",
            get: "/Base/plants/all/active",
            post: "/Base/plants",
            put: "/Base/plants/IdPlant=",
            delete: "/Base/plants/IdPlant="
        },
        table: {
            title: "Plantas",
            columns: [
                { label: "ID", path: "IdPlant", widthPoints: 0 },
                { label: "Nome", path: "Name" },
                { label: "Código do ambiente", path: "ERPCode" },
            ]
        },
        add: {
            title: "Nova planta",
            name: "Name",
            ignore: ["IdPlant"],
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
                    id: "ERPCode",
                    component: Input,
                    label: "Código do ambiente",
                    props: {
                        width: "30rem",
                        value: "{campos>/ERPCode}"
                    },
                    customData: {
                        required: true,
                        path: "ERPCode"
                    }
                }
            ]
        },
        custom: []
    }
}