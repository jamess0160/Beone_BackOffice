import { FrameRoute } from "..";
import { menuCabecalho } from "../base/pages/app/src/menuCabecalho";
import { menuInicial } from "../base/pages/menuInicial/src/menuInicial";

menuCabecalho.push({
	name: "Biblioteca",
	position: 2,
	icon: "sap-icon://education",
	items: [
		{
			name: "Cadastro",
			icon: "sap-icon://add-coursebook",
			url: "#/Biblioteca/Cadastro",
		},
		{
			name: "Empréstimos e reservas",
			icon: "sap-icon://bookmark-2",
			url: "#/Biblioteca/Emprestimo",
		},
		{
			name: "Relatórios",
			icon: "sap-icon://add-document",
			items: [
				{
					name: "Relatório de Emprestimos",
					icon: "sap-icon://add-document",
					url: "#/Biblioteca/RelatorioEmprestimos",
				},
				{
					name: "Relatório de multas",
					icon: "sap-icon://add-document",
					url: "#/Biblioteca/RelatorioMultas",
				},
				{
					name: "Relatório de Reservas",
					icon: "sap-icon://add-document",
					url: "#/Biblioteca/RelatorioReservas",
				},
			],
		},
	],
});

menuInicial.push({
	name: "Biblioteca",
	position: 2,
	icon: "sap-icon://education",
	items: [
		{
			titulo: "Cadastro",
			icone: "sap-icon://add-coursebook",
			url: "#/Biblioteca/Cadastro",
			descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
		},
		{
			titulo: "Empréstimos e reservas",
			icone: "sap-icon://bookmark-2",
			url: "#/Biblioteca/Emprestimo",
			descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
		},
		{
			titulo: "Relatório de Emprestimos",
			icone: "sap-icon://add-document",
			url: "#/Biblioteca/RelatorioEmprestimos",
			descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
		},
		{
			titulo: "Relatório de multas",
			icone: "sap-icon://add-document",
			url: "#/Biblioteca/RelatorioMultas",
			descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
		},
		{
			titulo: "Relatório de Reservas",
			icone: "sap-icon://add-document",
			url: "#/Biblioteca/RelatorioReservas",
			descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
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
		pattern: "Biblioteca/Emprestimo",
		name: "Emprestimo",
		viewId: "Emprestimo",
		view: "Biblioteca.pages.Emprestimo.index",
	},
	{
		pattern: "Biblioteca/RelatorioEmprestimos",
		name: "RelatorioEmprestimos",
		viewId: "RelatorioEmprestimos",
		view: "Biblioteca.pages.RelatorioEmprestimos.index",
	},
	{
		pattern: "Biblioteca/RelatorioMultas",
		name: "RelatorioMultas",
		viewId: "RelatorioMultas",
		view: "Biblioteca.pages.RelatorioMultas.index",
	},
	{
		pattern: "Biblioteca/RelatorioReservas",
		name: "RelatorioReservas",
		viewId: "RelatorioReservas",
		view: "Biblioteca.pages.RelatorioReservas.index",
	},
];
