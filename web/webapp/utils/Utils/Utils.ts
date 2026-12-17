import Label from "sap/m/Label"
import MessageBox from "sap/m/MessageBox"
import Control from "sap/ui/core/Control"
import UI5Element from "sap/ui/core/Element"
import Export from "sap/ui/core/util/Export"
import ExportTypeCSV from "sap/ui/core/util/ExportTypeCSV"
import JSONModel from "sap/ui/model/json/JSONModel"
import Table from "sap/ui/table/Table"
import { HandleError } from "./sections/handleError"
import moment from "moment"
import { Formatters } from "./sections/formatters"

export class Utils {

    public readonly HandleError = new HandleError(this)
    public readonly Formatters = new Formatters()

    public pooling<T extends (...params: any[]) => Promise<void>>(poolingFunction: T, intervalMS: int, errorMessage: string, instance: any, ...params: Parameters<T>) {

        const localHash = location.hash

        const intervalo = setInterval(async () => {
            if (localHash !== location.hash || document.hidden) {
                return
            }

            poolingFunction.call(instance, ...params).catch((error) => {
                clearInterval(intervalo)
                this.HandleError.run(error, errorMessage)
            })
        }, intervalMS)

        poolingFunction.call(instance, ...params).catch((error) => {
            clearInterval(intervalo)
            this.HandleError.run(error, errorMessage)
        })

        return intervalo
    }

    public sleep(time: number) {
        return new Promise((resolve) => {
            setTimeout(resolve, time)
        })
    }

    public async exportCSV(table: Table, name: string, path: string, model: JSONModel, separator: string = ",") {
        // cria as colunas para serem usadas pela bibliteca Export pra gerar o CSV
        let colunas = table.getColumns().map(item => {
            let template = item.getTemplate()

            if (typeof template == "string") return
            let path = template.getBindingPath("text")
            return {
                name: (item.getLabel() as Label).getText(),
                template: {
                    content: `{${path}}`
                }
            }
        })

        //@ts-ignore Cria o objeto de exportação passando as configurações necessarias
        let oExport = new Export({
            exportType: new ExportTypeCSV({
                separatorChar: separator
            }),
            models: model,
            rows: {
                path: path
            },
            columns: colunas
        })
        oExport.saveFile(name)
    }

    public async exportCSVFromArray(array: any[], name: string, separator: string = ",") {
        // cria as colunas para serem usadas pela bibliteca Export pra gerar o CSV
        let colunas = Object.keys(array.at(0)).map((item) => {
            return {
                name: item,
                template: {
                    content: `{${item}}`
                }
            }
        })

        //@ts-ignore Cria o objeto de exportação passando as configurações necessarias
        let oExport = new Export({
            exportType: new ExportTypeCSV({
                separatorChar: separator
            }),
            models: new JSONModel(array),
            rows: {
                path: "/"
            },
            columns: colunas
        })
        oExport.saveFile(name)
    }

    public asyncMessageBox(type: keyof MessageBox, text: string, props?: Parameters<MessageBox['alert']>[1]): Promise<keyof typeof MessageBox.Action> {
        return new Promise((resolve) => {

            let box = MessageBox[type]

            if (typeof box !== "function") {
                throw new Error()
            }

            box(text, {
                ...props,
                onClose(action: keyof typeof MessageBox.Action) {
                    resolve(action)
                }
            })
        })
    }

    public async resolvePromiseObj<T extends Record<string, Promise<any>>>(promises: T): Promise<{ [K in keyof T]: Awaited<T[K]> }> {
        let arrayKeys = Object.keys(promises)
        let resultPromisses = await Promise.all(Object.values(promises))

        return resultPromisses.reduce((old, item, index) => {
            old[arrayKeys[index]] = item

            return old
        }, {})
    }

    public getDomRef<T extends Element>(element: UI5Element) {
        return new Promise<T>((resolve) => {
            let interval = setInterval(() => {
                if (element.getDomRef()) {
                    clearInterval(interval)
                    resolve(element.getDomRef() as T)
                }
            })
        })
    }

    public async tryCatch(fn: () => Promise<void>, config: { busyControl: Control, errorMessage: string }) {
        config.busyControl.setBusy(true)
        try {
            await fn()
        } catch (error) {
            this.HandleError.run(error, config.errorMessage)
        } finally {
            config.busyControl.setBusy(false)
        }
    }

    public calcPercent(max: number, value: number) {
        let percent = (value * 100) / max

        if (percent > 100) return 100
        if (percent < 0) return 0
        if (isNaN(percent)) return 0

        return percent
    }

    public generateTimeDiff(start: string | Date, end: string | Date = new Date(), options?: GenerateTimeDurationOption) {
        let momentStart = moment(start)
        let momentEnd = moment(end)

        return this.generateTimeDuration(momentEnd.diff(momentStart), "milliseconds", options)
    }

    public generateTimeDuration(duration: number, unit: moment.unitOfTime.DurationConstructor = "millisecond", options?: GenerateTimeDurationOption) {
        let years = this.formatLeftZero(moment.duration(duration, unit).years())
        let months = this.formatLeftZero(moment.duration(duration, unit).months())
        let days = this.formatLeftZero(moment.duration(duration, unit).days())
        let hours = this.formatLeftZero(moment.duration(duration, unit).hours())
        let minutes = this.formatLeftZero(moment.duration(duration, unit).minutes())
        let seconds = this.formatLeftZero(moment.duration(duration, unit).seconds())

        let baseDiff = `${hours}h ${minutes}m ${seconds}s`

        if (options?.startOnMinute) {
            baseDiff = `${minutes}m ${seconds}s`

            if (hours !== "00") {
                baseDiff = hours + "h " + baseDiff
            }
        }

        if (days !== "00") {
            baseDiff = days + "d " + baseDiff
        }

        if (months !== "00") {
            baseDiff = months + "m " + baseDiff
        }

        if (years !== "00") {
            baseDiff = years + "a " + baseDiff
        }

        return baseDiff
    }

    public formatLeftZero(value: number) {
        if (value >= 10) {
            return value.toString()
        }

        if (value === 0) {
            return "00"
        }

        return "0" + value
    }

    public roundTo(value: number, round: number) {
        let remainder = value % round
        let roundHalf = round / 2

        if (remainder >= roundHalf) {
            return Math.floor(value / round) * round + round
        }

        return (Math.floor(value / round) * round) || value
    }

    public getNestedValue<T = any>(path: string, obj: Record<string, any>): T {
        const separator = "."

        if (!path) return obj as T

        return path.split(separator).reduce((old, key) => {
            return old ? old[key] : null
        }, obj) as T
    }

    public generateDictionary<T>(data: T[], key: keyof T): Record<string, T[]> {
        return data.reduce<Record<string, T[]>>((old, item) => {

            let prop = item[key] as string

            if (!old[prop]) {
                old[prop] = []
            }

            old[prop].push(item)

            return old
        }, {})
    }
}

export const utils = new Utils()

interface GenerateTimeDurationOption {
    startOnMinute?: boolean
}