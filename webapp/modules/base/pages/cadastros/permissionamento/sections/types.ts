export namespace PermissionamentoTypes {
	export interface TreeNode {
		name: string
		icon: string
		Key: string
		selected: boolean
		description?: string
		items?: TreeNode[]
	}

	export type ModuleMenuItem = TreeNode & (| { url: string } | { items: ModuleMenuItem[] })
}