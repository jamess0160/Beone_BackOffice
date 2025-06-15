export class Formatters {
    public dateTimeFormatter(value?: string) {
        if (!value) return ""

        return new Date(value).toLocaleString("pt-br")
    }
}