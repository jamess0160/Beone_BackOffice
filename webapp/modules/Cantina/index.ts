import { FrameRoute } from "..";
import { modulesMenus } from "../base/utils/modulesMenus";

modulesMenus.push({
	Name: "Cantina",
	Position: 3,
	Icon: "sap-icon://meal",
	Key: "cantina",
	Items: [
		{
			Name: "Apontamento",
			Icon: "sap-icon://add",
			Url: "#/Cantina/Apontamento",
			Description: "",
			Key: "cantina_apontamento",
			InternalPermissions: [
				{
					Name: "Cadastro de apontamento retroativo",
					Icon: "sap-icon://date-time",
					Key: "cantina_apontamento_dateInput",
				}
			]
		},
		{
			Name: "Relatório de vendas",
			Icon: "sap-icon://manager-insight",
			Url: "#/Cantina/RelatorioVendas",
			Description: "",
			Key: "cantina_relatorio_vendas",
		},
		{
			Name: "Controle de estoque",
			Icon: "sap-icon://product",
			Url: "#/Cantina/Estoque",
			Description: "",
			Key: "cantina_controle_estoque",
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
