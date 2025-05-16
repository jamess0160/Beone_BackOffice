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
			name: "Novo Membro",
			icon: "sap-icon://monitor-payments",
			url: "#/Biblioteca/NovoMembro",
		},
		{
			name: "Atualizar assinatura",
			icon: "sap-icon://payment-approval",
			url: "#/Biblioteca/AtualizarAssinatura",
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
			titulo: "Novo Membro",
			icone: "sap-icon://monitor-payments",
			url: "#/Biblioteca/NovoMembro",
			descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
		},
		{
			titulo: "Atualizar assinatura",
			icone: "sap-icon://payment-approval",
			url: "#/Biblioteca/AtualizarAssinatura",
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
		pattern: "Biblioteca/NovoMembro",
		name: "NovoMembro",
		viewId: "NovoMembro",
		view: "Biblioteca.pages.NovoMembro.index",
	},
	{
		pattern: "Biblioteca/AtualizarAssinatura",
		name: "AtualizarAssinatura",
		viewId: "AtualizarAssinatura",
		view: "Biblioteca.pages.AtualizarAssinatura.index",
	},
];
