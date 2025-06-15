import { FrameRoute } from "..";
import { modulesMenus } from "../base/utils/modulesMenus";

modulesMenus.push({
	name: "Biblioteca",
	position: 2,
	icon: "sap-icon://education",
	items: [
		{
			name: "Cadastro",
			icon: "sap-icon://add-coursebook",
			url: "#/Biblioteca/Cadastro",
			description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
		},
		{
			name: "Movimentacões de livros",
			icon: "sap-icon://bookmark-2",
			url: "#/Biblioteca/Movimentacoes",
			description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
		},
		{
			name: "Relatórios",
			icon: "sap-icon://add-document",
			description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
			items: [
				{
					name: "Relatório de Emprestimos",
					icon: "sap-icon://add-document",
					url: "#/Biblioteca/RelatorioEmprestimos",
					description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
				},
				{
					name: "Relatório de multas",
					icon: "sap-icon://add-document",
					url: "#/Biblioteca/RelatorioMultas",
					description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
				},
				{
					name: "Relatório de Reservas",
					icon: "sap-icon://add-document",
					url: "#/Biblioteca/RelatorioReservas",
					description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
				},
			],
		},
	],
});

export const BibliotecaModuleRoutes: FrameRoute[] = [
	{
		pattern: "Biblioteca/Cadastro",
		name: "Cadastro",
		viewId: "Cadastro",
		view: "Biblioteca.pages.Cadastro.index",
	},
	{
		pattern: "Biblioteca/Movimentacoes",
		name: "Movimentacoes",
		viewId: "Movimentacoes",
		view: "Biblioteca.pages.Movimentacoes.index",
	},
	{
		pattern: "Biblioteca/RelatorioEmprestimos",
		name: "RelatorioEmprestimos",
		viewId: "RelatorioEmprestimos",
		view: "Biblioteca.pages.Relatorios.RelatorioEmprestimos.index",
	},
	{
		pattern: "Biblioteca/RelatorioMultas",
		name: "RelatorioMultas",
		viewId: "RelatorioMultas",
		view: "Biblioteca.pages.Relatorios.RelatorioMultas.index",
	},
	{
		pattern: "Biblioteca/RelatorioReservas",
		name: "RelatorioReservas",
		viewId: "RelatorioReservas",
		view: "Biblioteca.pages.Relatorios.RelatorioReservas.index",
	},
];
