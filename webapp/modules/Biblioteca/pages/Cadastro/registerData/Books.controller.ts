import { Cadastro } from "bti_framework/Frame/templates/Cadastros/config.controller"
import Default from "bti_framework/Frame/templates/Cadastros/default.controller"
import { Biblioteca_Authors_Connections } from "bti_framework/modules/Biblioteca/connections/Authors.connection"
import { Biblioteca_Categories_Connections } from "bti_framework/modules/Biblioteca/connections/Categories.connection"
import IconTabBar from "sap/m/IconTabBar"
import Input from "sap/m/Input"
import Item from "sap/ui/core/Item"

export const books: Cadastro = {
    childPath: "bti_framework.modules.biblioteca.pages.cadastro.registerData.Books",
    data: {
        title: "Cadastro de Livros",
        description: "Aqui você pode cadastrar novos livros",
        query: {
            id: "IdBook",
            get: "/Biblioteca/Books/register",
            post: "/Biblioteca/Books",
            put: "/Biblioteca/Books/IdBook=",
            delete: "/Biblioteca/Books/IdBook="
        },
        table: {
            title: "Livros",
            columns: [
                { label: "ID", path: "IdBook", widthPoints: 0 },
                { label: "Título", path: "Title" },
                { label: "Autor", path: "Authors/Name" },
                { label: "Categoria", path: "Categories/Description" },
            ]
        },
        add: {
            title: "Novo livro",
            name: "Title",
            ignore: ["IdBook", "Authors", "Categories"],
            fields: [
                {
                    id: "Title",
                    component: Input,
                    label: "Título",
                    props: {
                        width: "30rem",
                        type: "Text",
                        maxLength: 255,
                        value: "{campos>/Title}"
                    },
                    customData: {
                        required: true,
                        path: "Title"
                    }
                },
                {
                    id: "AuthorName",
                    component: Input,
                    label: "Autor",
                    props: {
                        width: "30rem",
                        type: "Text",
                        maxLength: 255,
                        value: "{campos>/AuthorName}",
                        showSuggestion: true,
                    },
                    customData: {
                        required: true,
                        path: "AuthorName"
                    }
                },
                {
                    id: "CategoryDescription",
                    component: Input,
                    label: "Categoria",
                    props: {
                        width: "30rem",
                        type: "Text",
                        maxLength: 255,
                        value: "{campos>/CategoryDescription}",
                        showSuggestion: true,
                    },
                    customData: {
                        required: true,
                        path: "CategoryDescription"
                    }
                },
            ]
        },
        custom: []
    }
}

export default class Books extends Default {

    async configurarCadastros(pagina: string) {
        this.dadosCadastro = this.getParam("registerData")[pagina].data

        this.getModel("telaCadastro").setData(this.dadosCadastro)

        this.renderTable(this.dadosCadastro)
        await this.renderAdd(this.dadosCadastro.add)

        this.configFields()
    }

    private async configFields() {
        let AuthorName = this.formFragment.getField<Input>("AuthorName")
        let CategoryDescription = this.formFragment.getField<Input>("CategoryDescription")

        let [Autors, Categories] = await Promise.all([
            Biblioteca_Authors_Connections.getAll(),
            Biblioteca_Categories_Connections.getAll()
        ])

        Autors.forEach((item) => {
            AuthorName.addSuggestionItem(new Item({ key: item.Name, text: item.Name }))
        })

        Categories.forEach((item) => {
            CategoryDescription.addSuggestionItem(new Item({ key: item.Description, text: item.Description }))
        })

    }

    navToEdit() {
        this.buttonChange("editar")
        let campos = this.cadastroItemTabela
        let name = this.dadosCadastro.add.name || "name"
        let titulo = `Editar ${campos[name]}`

        this.formFragment.setTitle(titulo)
        this.getModel("campos").setData({
            Title: campos.Title,
            AuthorName: campos.Authors.Name,
            CategoryDescription: campos.Categories.Description,
        });
        this.getById<IconTabBar>("barra").setSelectedKey("adicionar")
    }

}