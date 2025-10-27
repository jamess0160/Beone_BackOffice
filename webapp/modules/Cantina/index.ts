import { FrameRoute } from "..";
import { modulesMenus } from "../base/utils/modulesMenus";

modulesMenus.push({
	name: "Cantina",
	position: 3,
	icon: "sap-icon://meal",
	items: [
		{
			name: "Apontamento",
			icon: "sap-icon://add",
			url: "#/Cantina/Apontamento",
			description: "",
		},
		{
			name: "Relatório de vendas",
			icon: "sap-icon://manager-insight",
			url: "#/Cantina/RelatorioVendas",
			description: "",
		},
		{
			name: "Controle de estoque",
			icon: "sap-icon://product",
			url: "#/Cantina/Estoque",
			description: "",
		},
	],
});

export const CantinaModuleRoutes: FrameRoute[] = [
	{
		pattern: "Cantina/Apontamento",
		name: "Apontamento",
		viewId: "Apontamento",
		view: "Cantina.pages.Apontamento.index",
	},
	{
		pattern: "Cantina/RelatorioVendas",
		name: "RelatorioVendas",
		viewId: "RelatorioVendas",
		view: "Cantina.pages.RelatorioVendas.index",
	},
	{
		pattern: "Cantina/Estoque",
		name: "Estoque",
		viewId: "Estoque",
		view: "Cantina.pages.Estoque.index",
	},
];
