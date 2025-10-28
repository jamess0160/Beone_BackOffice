import { BaseSection } from "bti_framework/utils/base/BaseSection";
import { utils } from "bti_framework/utils/Utils/Utils";
import MenuController from "../config.controller";
import BlockLayout from "sap/ui/layout/BlockLayout";
import BlockLayoutRow from "sap/ui/layout/BlockLayoutRow";
import BlockLayoutCell from "sap/ui/layout/BlockLayoutCell";
import ObjectIdentifier from "sap/m/ObjectIdentifier";
import ObjectStatus from "sap/m/ObjectStatus";
import VBox from "sap/m/VBox";
import Control from "sap/ui/core/Control";
import Event from "sap/ui/base/Event";
import HBox from "sap/m/HBox";
import Icon from "sap/ui/core/Icon";
import { ModuleMenuItem } from "../../../utils/modulesMenus";

export class LoadMenuTiles extends BaseSection<MenuController> {

	async run(menuItems: ModuleMenuItem[]) {

		menuItems = menuItems.filter((item) => Boolean(item.description))

		let blockLayout = this.instance.getById<BlockLayout>("BlockLayout")

		blockLayout.destroyContent()

		menuItems.forEach((item, index) => {
			let isEven = index % 2 === 0

			if (isEven) {
				blockLayout.addContent(new BlockLayoutRow({
					content: this.generateBlock(item)
				}))
				return
			}

			let row = blockLayout.getContent().at(-1)

			row.addContent(this.generateBlock(item))
		})

		this.checkSingleBlockRow()
		this.setIconSize()
	}

	private generateBlock(item: ModuleMenuItem) {
		return new BlockLayoutCell({
			backgroundColorSet: "ColorSet11",
			content: [
				new VBox({
					items: [
						new ObjectIdentifier({ title: item.name, titleActive: true, titlePress: this.link.bind(this), }).addStyleClass("title").data("data", item),
						new ObjectStatus({ text: item.description, state: "Success" }),
						new HBox({
							justifyContent: "Center",
							items: new Icon({ src: item.icon, color: "Default", decorative: false, press: this.link.bind(this) }).addStyleClass("sapUiMediumMarginTopBottom hover").data("data", item)
						})
					]
				})
			]
		})
	}

	private checkSingleBlockRow() {
		let blockLayout = this.instance.getById<BlockLayout>("BlockLayout")

		let rows = blockLayout.getContent()

		rows.forEach((item) => {
			let blocks = item.getContent()

			if (blocks.length === 1) {
				item.addContent(new BlockLayoutCell())
			}
		})
	}

	private setIconSize(): void {
		let blockLayout = this.instance.getById<BlockLayout>("BlockLayout")

		let icons = this.instance.getAllComponent(Icon, blockLayout)

		icons.forEach(async (item) => {

			let vbox = item.getParent() as VBox
			let dom = await utils.getDomRef(vbox)
			item.setSize(`${dom.clientWidth / 5}px`)
		})
	}

	private link(event: Event) {
		let botao = event.getSource() as Control
		let data = botao.data("data") as ModuleMenuItem

		if ('url' in data) {
			location.hash = data.url
		} else {
			this.run(data.items)
		}
	}
}