import { FrameRoute } from "..";
import { modulesMenus } from "../base/utils/modulesMenus";

modulesMenus.push({
	Name: "Biblioteca",
	Position: 2,
	Icon: "sap-icon://education",
	Key: "biblioteca",
	Items: [
		{
			Name: "Cadastro",
			Icon: "sap-icon://add-coursebook",
			Url: "#/Biblioteca/Cadastro",
			Description: "",
			Key: "biblioteca_cadastro",
		},
		{
			Name: "Movimentações de livros",
			Icon: "sap-icon://bookmark-2",
			Url: "#/Biblioteca/Movimentacoes",
			Description: "",
			Key: "biblioteca_movimentacoes",
		},
		{
			Name: "Consulta de livros",
			Icon: "sap-icon://search",
			Url: "#/Biblioteca/ConsultaLivros",
			Description: "",
			Key: "biblioteca_consultas",
		},
		{
			Name: "Relatórios",
			Icon: "sap-icon://manager-insight",
			Description: "",
			Key: "biblioteca_relatorios",
			Items: [
				{
					Name: "Relatório de Emprestimos",
					Icon: "sap-icon://bookmark-2",
					Url: "#/Biblioteca/RelatorioEmprestimos",
					Description: "",
					Key: "biblioteca_relatorios_emprestimos",
				},
				{
					Name: "Relatório de multas",
					Icon: "sap-icon://loan",
					Url: "#/Biblioteca/RelatorioMultas",
					Description: "",
					Key: "biblioteca_relatorios_multas",
				},
				{
					Name: "Relatório de Reservas",
					Icon: "sap-icon://save",
					Url: "#/Biblioteca/RelatorioReservas",
					Description: "",
					Key: "biblioteca_relatorios_reservas",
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
