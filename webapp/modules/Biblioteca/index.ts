import { FrameRoute } from "..";
import { menuCabecalho } from "../base/pages/app/src/menuCabecalho";
import { menuInicial } from "../base/pages/menuInicial/src/menuInicial";

menuCabecalho.push({
	name: "Biblioteca",
	position: 2,
	icon: "sap-icon://add-document",
	items: [
		{
			name: "Cadastro",
			icon: "sap-icon://add-document",
			url: "#/Biblioteca/Cadastro",
		},
	],
});

menuInicial.push({
	name: "Biblioteca",
	position: 2,
	icon: "sap-icon://add-document",
	items: [
		{
			titulo: "Cadastro",
			icone: "sap-icon://add-document",
			url: "#/Biblioteca/Cadastro",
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
];
