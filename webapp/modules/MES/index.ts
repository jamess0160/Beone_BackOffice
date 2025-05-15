import { FrameRoute } from "..";
import { menuCabecalho } from "../base/pages/app/src/menuCabecalho";
import { menuInicial } from "../base/pages/menuInicial/src/menuInicial";

menuCabecalho.push({
    name: "MES",
    position: 2,
    icon: "sap-icon://add-document",
    items: [
        {
            name: "Relatórios",
            icon: "sap-icon://add-activity",
            url: "#/cadastros/operacionais",
            items: [
                {
                    name: "Relatórios de Peças",
                    icon: "sap-icon://add-activity",
                    url: "#/cadastros/operacionais",
                    items: [
                        {
                            name: "Relatório de Peças #1",
                            icon: "sap-icon://add-activity",
                            url: "#/cadastros/operacionais",
                        },
                        {
                            name: "Relatório de Peças #2",
                            icon: "sap-icon://customer",
                            url: "#/cadastros/usuarios",
                        }
                    ]
                },
                {
                    name: "Relatório de paradas",
                    icon: "sap-icon://customer",
                    url: "#/cadastros/usuarios",
                }
            ]
        },
        {
            name: "Monitoramento",
            icon: "sap-icon://customer",
            url: "#/cadastros/usuarios",
        }
    ]
})

menuInicial.push({
    name: "MES",
    position: 2,
    icon: "sap-icon://shipping-status",
    items: []
})

export const mesModuleRoutes: FrameRoute[] = [

]