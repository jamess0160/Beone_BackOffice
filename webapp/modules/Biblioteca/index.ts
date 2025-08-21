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
			description: "",
		},
		{
			name: "Movimentações de livros",
			icon: "sap-icon://bookmark-2",
			url: "#/Biblioteca/Movimentacoes",
			description: "",
		},
		{
			name: "Consulta de livros",
			icon: "sap-icon://search",
			url: "#/Biblioteca/ConsultaLivros",
			description: "",
		},
		{
			name: "Relatórios",
			icon: "sap-icon://manager-insight",
			description: "",
			items: [
				{
					name: "Relatório de Emprestimos",
					icon: "sap-icon://bookmark-2",
					url: "#/Biblioteca/RelatorioEmprestimos",
					description: "",
				},
				{
					name: "Relatório de multas",
					icon: "sap-icon://loan",
					url: "#/Biblioteca/RelatorioMultas",
					description: "",
				},
				{
					name: "Relatório de Reservas",
					icon: "sap-icon://save",
					url: "#/Biblioteca/RelatorioReservas",
					description: "",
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
	{
		pattern: "Biblioteca/ConsultaLivros",
		name: "ConsultaLivros",
		viewId: "ConsultaLivros",
		view: "Biblioteca.pages.ConsultaLivros.index",
	},
];
