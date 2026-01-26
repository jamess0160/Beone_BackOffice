import Text from "sap/m/Text";
import JSONModel from "sap/ui/model/json/JSONModel";
import Column from "sap/ui/table/Column";
import Table, { $TableColumnMoveEventParameters, $TableColumnResizeEventParameters, $TableFilterEventParameters, $TableSettings, $TableSortEventParameters } from "sap/ui/table/Table";
import Label from "sap/m/Label";
import Panel from "sap/m/Panel";
import Button, { $ButtonSettings } from "sap/m/Button";
import OverflowToolbar from "sap/m/OverflowToolbar";
import FilterOperator from "sap/ui/model/FilterOperator";
import Control from "sap/ui/core/Control";
import { IndicationColor, MessageType, TextAlign } from "sap/ui/core/library";
import TreeTable from "sap/ui/table/TreeTable";
import JSONListBinding from "sap/ui/model/json/JSONListBinding";
import Filter from "sap/ui/model/Filter";
import Event from "sap/ui/base/Event";
import Sorter from "sap/ui/model/Sorter";
import BaseFragment from "bti_framework/Frame/BaseFragment";
import { utils } from "bti_framework/utils/Utils/Utils";
import { tableCollumnConfigStorage } from "./storage";

export default class TabelaPadrao extends BaseFragment<ITabelaPadrao> {

	public defaultParams: Partial<TabelaPadraoParams> = {
		config: {
			id: "",
			title: "",
			titlePosition: "table"
		}
	}

	Tabela: Table | TreeTable

	public onInit() {
		let config = this.getParam("config")

		let [Table, TreeTable] = this.Component.getContent() as [Table, TreeTable]

		if (config.treeChildPath) {
			Table.setVisible(false)
			TreeTable.setVisible(true)
			this.Tabela = TreeTable
		} else {
			TreeTable.setVisible(false)
			Table.setVisible(true)
			this.Tabela = Table
		}

		let componentConfig = this.getParam("componentConfig")
		let modelData = this.getModel("data")

		let columns = this.getParam("columns")
		let dados = modelData || new JSONModel(this.getParam("data"))

		this.validateColumns(columns)

		this.setModel(new JSONModel({ dataLength: dados.getProperty("/length") }), "table")
		this.Tabela.setModel(dados)
		this.Tabela.setModel(new JSONModel(columns), "internalCollumns")

		dados.bindProperty("/").attachChange(() => this.afterFilter())

		if (config) this.configTable(config);
		if (componentConfig) this.configComponent(componentConfig);

		this.Tabela.getColumns().forEach(this.configCollumn.bind(this))

		this.Tabela.attachColumnResize((event) => {
			this.onCollumnResize(config, event)
		})

		this.Tabela.attachColumnMove((event) => {
			this.onCollumnMove(config, event)
		})

		this.configCollumnWidth(config, dados)
		this.cacheSelection()
	}

	private validateColumns(columns: ColumnConfig[]) {
		if (!columns) {
			throw new Error("A Propriedade obrigatória colunas não existe")
		}

		if (!Array.isArray(columns)) {
			throw new Error("A Propriedade obrigatória colunas não é um Array")
		}

		let validateLabel = columns.find((item) => item.label === undefined)

		if (validateLabel) {
			throw new Error("A Propriedade obrigatória Label não foi encontrada em todos os objetos enviados na propriedade colunas!")
		}
	}

	private configTable(config: Config) {
		this.Component.setModel(new JSONModel(config), "config")

		if (config.exportCSV === false) {
			this.getById<Button>("TP-exportCSV").setVisible(false)
		}

		// if (config.exportPDF === false) {
		// 	this.getById<Button>("TP-exportPDF").setVisible(false)
		// }

		if (config.clearFilter === false) {
			this.getById<Button>("TP-clearFilter").setVisible(false)
		}

		if (config.rowStatusPath !== undefined) {
			this.Tabela.getRowSettingsTemplate().bindProperty("highlight", { path: config.rowStatusPath, formatter: config.rowStatusFormatter })
		}

		if (config.extraButtons) {
			this.configButtons(config.extraButtons)
		}

		if (config.treeChildPath) {
			this.Tabela.bindRows({
				path: "/",
				parameters: {
					arrayNames: [config.treeChildPath]
				}
			})
		}

		this.Tabela.attachFilter(this.onFilter.bind(this))
		this.Tabela.attachSort(this.onSort.bind(this))
	}

	private onFilter(event: Event<$TableFilterEventParameters>) {
		let collumn = event.getParameter("column")
		let { formatter, path, filterOperator }: ColumnConfig = collumn.data("config")

		if (!formatter) {
			return this.afterFilter()
		}

		if (filterOperator) {
			throw new Error("Ainda não é possivel fazer filtro com um filterOperator especifico, utilizando função de formatação")
		}

		event.preventDefault()
		let value = event.getParameter("value")

		let binding = this.Tabela.getBinding("rows") as JSONListBinding

		binding.filter(new Filter({
			path: "",
			test(p1) {
				return String(formatter(utils.getNestedValue(path.replaceAll("/", "."), p1))).includes(value)
			},
		}))

		this.afterFilter()
	}

	private async afterFilter() {
		await utils.sleep(500)
		let binding = this.Tabela.getBinding("rows") as JSONListBinding

		if (!binding) return

		this.getModel("table").setProperty("/dataLength", binding.getLength())
	}

	private onSort(event: Event<$TableSortEventParameters>) {
		let collumn = event.getParameter("column")
		let { sortFormatter, path }: ColumnConfig = collumn.data("config")

		if (!sortFormatter) {
			return
		}

		event.preventDefault()
		let sortOrder = event.getParameter("sortOrder")

		let binding = this.Tabela.getBinding("rows") as JSONListBinding

		binding.sort(new Sorter("", null, null, (a: any, b: any) => {
			let aValue = sortFormatter(a[path])
			let bValue = sortFormatter(b[path])

			if (typeof aValue === "string" || typeof bValue === "string") {
				let compareValue = aValue.toString().localeCompare(bValue.toString())
				return sortOrder === "Ascending" ? compareValue : compareValue * -1
			}

			let compareValue = aValue - bValue

			return sortOrder === "Ascending" ? compareValue : compareValue * -1
		}))
	}

	private configButtons(buttons: $ButtonSettings[]) {
		let toolBar = this.getById<OverflowToolbar>("toolbar")

		buttons.forEach((item) => {
			toolBar.addContent(new Button(item))
		})
	}

	private configComponent(componentConfig: $TableSettings) {
		let keys = Object.keys(componentConfig) as (keyof $TableSettings)[]

		keys.forEach((key) => {
			if (typeof componentConfig[key] == "function") {
				let func = componentConfig[key] as Function
				return this.Tabela.attachEvent(key, func)
			}

			this.Tabela.setProperty(key, componentConfig[key])
		})
	}

	private async configCollumn(collumn: Column) {

		this.configTextPath(collumn)

		this.configCollumnWidthPoints(collumn)

		this.configCollumnFilter(collumn)
		this.configCollumnSorter(collumn)
	}

	private configTextPath(collumn: Column) {
		// Pega o template da coluna e o caminho dela
		let text = collumn.getTemplate() as Text

		let { path, formatter, template, align }: ColumnConfig = collumn.data("config")

		if (template) {
			collumn.setTemplate(template)
			return
		}

		if (align) {
			text.setTextAlign(align)
		}

		// Add o caminho e o model ao template
		text.bindText({ path: path, formatter: formatter })
	}

	private async configCollumnWidthPoints(collumn: Column) {
		let htmlTable = this.Tabela.getDomRef()
		let minWidth = this.getCollumnMinWidth(collumn)
		let { widthPoints } = collumn.data("config")

		if (widthPoints === undefined) {
			collumn.setMinWidth(minWidth)
			return
		}

		if (widthPoints === 0) {
			collumn.setWidth(`${minWidth}px`)
			return
		}

		if (!htmlTable) {
			await utils.sleep(100)
			this.configCollumnWidthPoints(collumn)
			return
		}

		let width = htmlTable.clientWidth

		let collumnWidth = width * (widthPoints / 100)
		let finalWidth = collumnWidth > minWidth ? collumnWidth : minWidth

		collumn.setWidth(finalWidth + "px")
	}

	private getCollumnMinWidth(collumn: Column) {
		let label = collumn.getLabel() as Label
		let labelText = label.getText()
		let qtdeCaracteres = labelText.length

		let fontSize = window.getComputedStyle(document.querySelector("body")).getPropertyValue('font-size')
		let fontNumber = fontSize.replace(/[a-z]+/gi, "")

		return parseInt(fontNumber) / 2 * qtdeCaracteres + 30
	}

	private configCollumnFilter(collumn: Column) {
		let config: ColumnConfig = collumn.data("config")

		collumn.setFilterOperator(config.filterOperator)
		collumn.setFilterProperty(config.filterPath || config.path)
	}

	private configCollumnSorter(collumn: Column) {
		let config: ColumnConfig = collumn.data("config")

		collumn.setSortProperty(config.sorterPath || config.path)
	}

	private onCollumnResize(config: Config, event: Event<$TableColumnResizeEventParameters>) {
		let { column, width } = event.getParameters()

		let columns = this.getParam("columns")

		let index = columns.findIndex((item) => {
			let label = column.getLabel() as string | Label

			if (typeof label === "string") {
				return item.label === label
			}

			return item.label === label.getText()
		})

		if (index === -1) {
			console.error("Ocorreu um erro ao buscar o indíce da coluna", column, columns)
			return
		}

		tableCollumnConfigStorage.set(config.id, { originIndex: index, width })
	}

	private onCollumnMove(config: Config, event: Event<$TableColumnMoveEventParameters>) {
		let { column, newPos } = event.getParameters()

		let columns = this.getParam("columns")

		let index = columns.findIndex((item) => {
			let label = column.getLabel() as Label
			return item.label === label.getText()
		})

		if (index === -1) {
			console.error("Ocorreu um erro ao buscar o indíce da coluna", column, columns)
			return
		}

		tableCollumnConfigStorage.set(config.id, { originIndex: index, destinyIndex: newPos })
	}

	private async configCollumnWidth(config: Config, dataModel: JSONModel) {
		if (Array.isArray(dataModel.getData())) {
			this.configWidthBySize(dataModel)
			this.configuUserColumn(config)
			this.checkColumnsWidth()
		}

		dataModel.bindProperty("/").attachChange(async () => {
			this.configWidthBySize(dataModel)
			this.configuUserColumn(config)
			this.checkColumnsWidth()
		})
	}

	configWidthBySize(dataModel: JSONModel) {
		let columns = this.Tabela.getColumns()

		columns.forEach((item) => {
			let { path, formatter } = item.data("config") as ColumnConfig

			let btiPath = path.replace(/\//gi, ".")

			let biggestTextLength = this.getBiggestTextLength(btiPath, dataModel.getData(), formatter)

			let minWidth = this.getCollumnMinWidth(item)

			let actualWidth = parseFloat(item.getWidth().replace("px", ""))

			if (isNaN(actualWidth)) actualWidth = 0

			item.setWidth(Math.max(minWidth, biggestTextLength, actualWidth) + "px")
		})
	}

	async checkColumnsWidth() {
		let columns = this.Tabela.getColumns()
		let totalWidth = columns.reduce((old, item) => old + parseFloat(item.getWidth().replace("px", "")), 0)
		let htmlTable = await utils.getDomRef(this.Tabela)

		if (totalWidth < htmlTable.clientWidth) {
			let maxWidth = htmlTable.clientWidth
			let minColumnWidth = maxWidth / columns.length

			let biggerColumns = columns.filter((item) => parseFloat(item.getWidth().replace("px", "")) > minColumnWidth)
			let biggercolumnsWidth = biggerColumns.map((item) => parseFloat(item.getWidth().replace("px", "")))
			let totalBiggerColumnsWidth = biggercolumnsWidth.reduce((old, item) => old + item, 0)

			minColumnWidth = (maxWidth - totalBiggerColumnsWidth) / (columns.length - biggercolumnsWidth.length)

			columns.forEach((item) => {

				let collumnWidth = parseFloat(item.getWidth().replace("px", ""))

				if (minColumnWidth > collumnWidth) {
					item.setWidth(minColumnWidth + "px")
				}
			})
		}
	}

	private configuUserColumn(config: Config) {
		let tableCollunsConfig = tableCollumnConfigStorage.get(config.id)

		if (tableCollunsConfig.length === 0) return

		let columns = this.Tabela.getColumns()

		tableCollunsConfig.forEach((item) => {

			if (!columns[item.originIndex] || !item.width) return

			columns[item.originIndex].setWidth(item.width)
		})

		columns.forEach((item, index) => {
			let config = tableCollunsConfig.find((subItem) => subItem.originIndex === index)

			if (!config) return

			if (config.width) {
				item.setWidth(config.width)
			}

			if (config.destinyIndex !== undefined) {
				this.Tabela.removeColumn(item)
				this.Tabela.insertColumn(item, config.destinyIndex)
			}
		})
	}

	private getBiggestTextLength(path: string, data: Array<Record<string, any>>, formatter?: (param: any) => any) {

		let columnData = data.map((item) => {
			if (formatter) {
				return formatter(utils.getNestedValue(path, item))
			}
			return utils.getNestedValue(path, item)
		})

		if (columnData.length === 0) return 0

		let dataByLength = columnData.map((item) => item?.toString().length || 0).sort((a, b) => b - a)

		let biggestDataLength = dataByLength.at(0) as number

		return this.caracterQuantityToPx(biggestDataLength)
	}

	private caracterQuantityToPx(quantity: number) {
		let fontSize = window.getComputedStyle(document.querySelector("body")).getPropertyValue('font-size')
		let fontNumber = fontSize.replace(/[a-z]+/gi, "")

		return parseInt(fontNumber) / 2 * quantity + 30
	}

	public async onRendering() {
		this.configPanelHeigth()
	}

	private async configPanelHeigth() {
		let panelHTML = this.Component.getDomRef()

		if (!panelHTML) {
			await utils.sleep(500)
			this.configPanelHeigth()
			return
		}

		let panelContent = panelHTML.querySelector<HTMLDivElement>(".sapMPanelContent")
		panelContent.style.height = "100%"
	}

	public exportar_CSV() {
		let config: Config = this.getParam("config")
		utils.exportCSV(this.Tabela, config.title, "/", (this.Tabela.getModel() as JSONModel))
	}

	public exportar_PDF() {
		// this.exportarPDF(this.Tabela.$().get(0))
	}

	public clearFilters() {
		this.Tabela.getColumns().forEach((item) => {
			this.Tabela.filter(item, "")
		})
		this.Tabela.sort(undefined, undefined, false)
	}

	public resizeColumns() {
		let config = this.getParam("config")
		let dataModel = this.Tabela.getModel() as JSONModel

		tableCollumnConfigStorage.clear(config.id)
		this.configWidthBySize(dataModel)
		this.checkColumnsWidth()
		this.resetColumnsPosition()
	}

	private resetColumnsPosition() {
		let columnsConfig = this.getParam("columns")
		let columns = this.Tabela.getColumns()

		columnsConfig.forEach((item, index) => {
			let column = columns.find((subItem) => {
				let label = subItem.getLabel() as Label
				return label.getText() === item.label
			})

			if (!column) throw new Error(`Coluna ${item.label} não encontrada!`)

			this.Tabela.removeColumn(column)
			this.Tabela.insertColumn(column, index)
		})
	}

	private selectionCache: Set<string> = new Set()

	private cacheSelection() {

		const originHash = location.hash

		this.Tabela.attachRowSelectionChange((event) => {
			let context = event.getParameter("rowContext")
			let userInteraction = event.getParameter("userInteraction")

			if (!context || userInteraction === false) {
				return
			}

			let path = context.getPath()

			if (this.selectionCache.has(path)) {
				this.selectionCache.delete(path)
			} else {
				this.selectionCache.add(path)
			}
		})

		let interval = setInterval(() => {
			if (this.Component.isDestroyed()) {
				clearInterval(interval)
				return
			}

			if (location.hash !== originHash) {
				return
			}

			if (["Multi", "MultiToggle"].includes(this.Tabela.getSelectionMode()) === false) {
				return
			}

			let binding = this.Tabela.getBinding("rows") as JSONListBinding

			binding.getContexts().forEach((item, index) => {
				if (this.selectionCache.has(item.getPath())) {
					this.Tabela.addSelectionInterval(index, index)
				}
			})

		}, 500);

		this.Tabela.getModel().bindProperty("/").attachChange(() => {
			this.selectionCache = new Set()
		})
	}

	methods = {
		getTable: () => {
			return this.Tabela
		}
	}
}

//#region Interfaces / Types 

export interface ITabelaPadrao {
	params: TabelaPadraoParams,
	component: Panel
	methods: TabelaPadraoMethods
}

interface TabelaPadraoParams {
	config: Config
	columns: ColumnConfig[]
	data: JSONModel | any
	componentConfig?: Omit<$TableSettings, 'noData'>
}

interface TabelaPadraoMethods {
	getTable: () => Table
}

export interface ColumnConfig {
	label: string
	path?: string
	formatter?: (param: any) => void
	template?: Control
	widthPoints?: number
	filterOperator?: `${FilterOperator}`
	filterPath?: string | false
	sorterPath?: string | false
	sortFormatter?: (param: any) => any
	align?: TextAlign
}

interface Config {
	id: string
	title: string
	titlePosition?: "panel" | "table"
	noData?: string
	exportCSV?: boolean
	clearFilter?: boolean
	rowStatusPath?: string
	rowStatusFormatter?: (param: any) => RowStatus
	treeChildPath?: string
	extraButtons?: $ButtonSettings[]
}

export type RowStatus = `${MessageType}` | `${IndicationColor}`

//#endregion