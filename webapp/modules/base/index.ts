import { FrameRoute } from "..";
import { modulesMenus } from "./utils/modulesMenus";

modulesMenus.push({
    Name: "BES",
    Position: 1,
    Icon: "sap-icon://bold-text",
    Key: "BES",
    Items: [
        {
            Key: "BES_Menus",
            Name: "Menu",
            Icon: "sap-icon://home",
            ShowOnMenu: false,
            Url: "#/Base/Menu",
        },
        {
            Key: "BES_Cadastros",
            Name: "Cadastros",
            Icon: "sap-icon://accelerated",
            Description: "",
            Items: [
                {
                    Name: "Cadastros de Usuários",
                    Key: "BES_Cadastros_Usuarios",
                    Icon: "sap-icon://company-view",
                    Description: "",
                    Url: "#/Base/Cadastros/Usuarios",
                },
                {
                    Name: "Permissionamento",
                    Key: "BES_Cadastros_Permissionamento",
                    Icon: "sap-icon://role",
                    Description: "",
                    Url: "#/Base/Cadastros/Permissionamento",
                }
            ]
        },
        {
            Name: "Gestão de senhas",
            Key: "Gestão_Senhas",
            Icon: "sap-icon://private",
            Description: "",
            Url: "#/Base/VisualizarRecuperacao",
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