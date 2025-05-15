import { FrameRoute } from "..";
import { menuCabecalho } from "./pages/app/src/menuCabecalho";
import { menuInicial } from "./pages/menuInicial/src/menuInicial";

menuCabecalho.push({
    name: "BES",
    position: 1,
    icon: "sap-icon://bold-text",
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
        },
        {
            name: "Gestão de senhas",
            icon: "sap-icon://private",
            url: "#/visualizarRecuperacao",
        },
    ]
})

menuInicial.push({
    name: "BES",
    position: 1,
    icon: "sap-icon://bold-text",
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
        },
        {
            titulo: "Gestão de senhas",
            icone: "sap-icon://private",
            url: "#/visualizarRecuperacao",
            descricao: "Aqui você pode acessar a gestão de senhas"
        },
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
        pattern: "recuperarSenha",
        name: "recuperarSenha",
        viewId: "recuperarSenha",
        view: "base.pages.recuperarSenha.index"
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
    },
    {
        pattern: "visualizarRecuperacao",
        name: "visualizarRecuperacao",
        viewId: "visualizarRecuperacao",
        view: "base.pages.visualizarRecuperacao.index"
    },
    {
        pattern: "relatorios/padrao_data",
        name: "relatorio_padrao_data",
        viewId: "relatorio_padrao_data",
        view: "base.pages.relatorios.padrao_data.index"
    },
    {
        pattern: "relatorios/padrao_data_graph",
        name: "relatorio_padrao_data_graph",
        viewId: "relatorio_padrao_data_graph",
        view: "base.pages.relatorios.padrao_data_graph.index"
    }
]