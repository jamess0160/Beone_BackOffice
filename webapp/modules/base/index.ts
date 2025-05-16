import { FrameRoute } from "..";
import { menuCabecalho } from "./pages/app/src/menuCabecalho";
import { menuInicial } from "./pages/menuInicial/src/menuInicial";

menuCabecalho.push({
    name: "Início",
    position: 1,
    icon: "sap-icon://home",
    items: [
        {
            name: "Menu",
            icon: "sap-icon://home",
            url: "#/menu",
        },
        {
            name: "Cadastros",
            icon: "sap-icon://accelerated",
            items: [
                {
                    name: "Cadastros Operacionais",
                    icon: "sap-icon://building",
                    url: "#/cadastros/operacionais",
                },
                {
                    name: "Cadastros de Usuários",
                    icon: "sap-icon://company-view",
                    url: "#/cadastros/usuarios",
                }
            ]
        }
    ]
})

menuInicial.push({
    name: "Início",
    position: 1,
    icon: "sap-icon://home",
    items: [
        {
            titulo: "Cadastros Operacionais",
            icone: "sap-icon://building",
            url: "#/cadastros/operacionais",
            descricao: "Aqui você pode acessar os cadastros operacionais"
        },
        {
            titulo: "Cadastros de Usuários",
            icone: "sap-icon://company-view",
            url: "#/cadastros/usuarios",
            descricao: "Aqui você pode acessar os cadastros de usuários"
        }
    ]
})

export const baseModuleRoutes: FrameRoute[] = [
    {
        pattern: "",
        name: "login",
        viewId: "login",
        view: "base.pages.login.index"
    },
    {
        pattern: "menu",
        name: "menuInicial",
        viewId: "menuInicial",
        view: "base.pages.menuInicial.index"
    },
    {
        pattern: "cadastros/operacionais",
        name: "cadastros_operacionais",
        viewId: "cadastros_operacionais",
        view: "base.pages.cadastros.operacionais.index"
    },
    {
        pattern: "cadastros/usuarios",
        name: "cadastros_usuarios",
        viewId: "cadastros_usuarios",
        view: "base.pages.cadastros.usuarios.index"
    }
]