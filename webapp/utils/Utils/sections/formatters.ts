export class Formatters {

    public dateTimeFormatter(value?: string) {
        if (!value) return ""

        return new Date(value).toLocaleString("pt-br")
    }

    public dateFormatter(value?: string) {
        if (!value) return ""

        return new Date(value).toLocaleDateString("pt-br")
    }

    public priceFormatter(value?: number) {
        if (!value && value !== 0) return ""

        return value.toLocaleString("pt-br", { style: "currency", currency: "BRL" })
    }
}