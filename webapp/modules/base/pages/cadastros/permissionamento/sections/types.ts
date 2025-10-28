export namespace PermissionamentoTypes {
	export interface TreeNode {
		Name: string
		Icon: string
		Key: string
		Selected: boolean
		Description?: string
		Items?: TreeNode[]
	}

	export type ModuleMenuItem = TreeNode & (| { url: string } | { items: ModuleMenuItem[] })
}