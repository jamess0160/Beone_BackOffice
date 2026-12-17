class TableCollumnConfigStorage {
    public get(tableId: string): CollumnConfig[] {
        let json = localStorage.getItem(`tableCollumnWidth_${tableId}`)

        if (!json) return []

        return JSON.parse(json)
    }

    public set(tableId: string, data: CollumnConfig) {
        let tableData = this.get(tableId)

        let index = tableData.findIndex((item) => item.originIndex === data.originIndex)

        if (index !== -1) {
            tableData[index] = Object.assign(tableData[index], data)
        } else {
            tableData.push(data)
        }

        localStorage.setItem(`tableCollumnWidth_${tableId}`, JSON.stringify(tableData))
    }

    public clear(tableId: string) {
        localStorage.removeItem(`tableCollumnWidth_${tableId}`)
    }
}

export const tableCollumnConfigStorage = new TableCollumnConfigStorage()

interface CollumnConfig {
    originIndex: number
    destinyIndex?: number
    width?: string
}