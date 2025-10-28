import { FrameRoute } from "..";
import { modulesMenus } from "./utils/modulesMenus";

modulesMenus.push({
    name: "BES",
    position: 1,
    icon: "sap-icon://bold-text",
    Key: "BES",
    items: [
        {
            Key: "BES_Menus",
            name: "Menu",
            icon: "sap-icon://home",
            url: "#/Base/Menu",
        },
        {
            Key: "BES_Cadastros",
            name: "Cadastros",
            icon: "sap-icon://accelerated",
            description: "Aqui você pode acessar o menu de cadastros do modulo BES",
            items: [
                {
                    name: "Cadastros de Usuários",
                    Key: "BES_Cadastros_Usuarios",
                    icon: "sap-icon://company-view",
                    description: "Aqui você pode acessar os cadastros de usuários",
                    url: "#/Base/Cadastros/Usuarios",
                },
                {
                    name: "Permissionamento",
                    Key: "BES_Cadastros_Permissionamento",
                    icon: "sap-icon://company-view",
                    description: "Aqui você pode ajustar o permissionamento de telas.",
                    url: "#/Base/Cadastros/Permissionamento",
                }
            ]
        },
        {
            name: "Gestão de senhas",
            Key: "Gestão_Senhas",
            icon: "sap-icon://private",
            description: "Aqui você pode acessar a gestão de senhas",
            url: "#/Base/VisualizarRecuperacao",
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
        pattern: "Base/Menu",
        name: "menuInicial",
        viewId: "menuInicial",
        view: "base.pages.menuInicial.index"
    },
    {
        pattern: "Base/RecuperarSenha",
        name: "recuperarSenha",
        viewId: "recuperarSenha",
        view: "base.pages.recuperarSenha.index"
    },
    {
        pattern: "Base/Cadastros/Operacionais",
        name: "cadastros_operacionais",
        viewId: "cadastros_operacionais",
        view: "base.pages.cadastros.operacionais.index"
    },
    {
        pattern: "Base/Cadastros/Usuarios",
        name: "cadastros_usuarios",
        viewId: "cadastros_usuarios",
        view: "base.pages.cadastros.usuarios.index"
    },
    {
        pattern: "Base/VisualizarRecuperacao",
        name: "visualizarRecuperacao",
        viewId: "visualizarRecuperacao",
        view: "base.pages.visualizarRecuperacao.index"
    },
    {
        pattern: "Base/SystemParams",
        name: "",
        viewId: "parametrosSistema",
        view: "base.pages.systemParams.index"
    },
    {
        pattern: "Base/Cadastros/Permissionamento",
        name: "Permissionamento",
        viewId: "Permissionamento",
        view: "base.pages.cadastros.Permissionamento.index"
    }
]