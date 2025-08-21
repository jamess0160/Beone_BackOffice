import { FrameRoute } from "..";
import { modulesMenus } from "../base/utils/modulesMenus";

modulesMenus.push({
	name: "Cantina",
	position: 3,
	icon: "sap-icon://add-document",
	items: [
		{
			name: "Apontamento",
			icon: "sap-icon://add-document",
			url: "#/Cantina/Apontamento",
			description: "",
		}
	],
});

export const CantinaModuleRoutes: FrameRoute[] = [
	{
		pattern: "Cantina/Apontamento",
		name: "Apontamento",
		viewId: "Apontamento",
		view: "Cantina.pages.Apontamento.index",
	},
];
