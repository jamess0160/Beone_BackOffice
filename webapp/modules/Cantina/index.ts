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
			name: "Relatório",
			icon: "sap-icon://manager-insight",
			url: "#/Cantina/Relatorio",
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
		pattern: "Cantina/Relatorio",
		name: "Relatorio",
		viewId: "Relatorio",
		view: "Cantina.pages.Relatorio.index",
	},
];
