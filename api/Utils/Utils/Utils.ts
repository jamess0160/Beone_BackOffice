import { config } from 'dotenv'
import path from "path";
import fs from 'fs/promises'
import { Formatters } from './formatters';

//  Funções de utilidades do projeto
export namespace Utils {

    export const formatters = new Formatters()

    //#region Utils functions

    let debouncerList: Record<string, NodeJS.Timeout> = {}

    export function debouncer(name: string, time: number, fn: (...params: any[]) => void, ...params: any[]) {
        clearTimeout(debouncerList[name])

        debouncerList[name] = setTimeout(fn, time, ...params)
    }

    export function sleep(time: number) {
        return new Promise((resolve) => {
            setTimeout(resolve, time)
        })
    }

    export async function resolveObjectPromises<T extends Record<string, Promise<any>>>(promises: T): Promise<{ [K in keyof T]: Awaited<T[K]> }> {
        let arrayPromisses = Object.values(promises)
        let resultPromisses = await Promise.all(arrayPromisses)

        let body = {} as { [K in keyof T]: Awaited<T[K]> }
        for (let i = 0; i < resultPromisses.length; i++) {
            const key = Object.keys(promises)[i] as keyof T

            body[key] = resultPromisses[i];
        }

        return body
    }

    export function generateDictionary<T>(data: T[], key: keyof T | ((item: T) => string)): Record<string, T[]> {
        return data.reduce<Record<string, T[]>>((old, item) => {

            let prop = typeof key === "function" ? key(item) : item[key] as string

            if (!old[prop]) {
                old[prop] = []
            }

            old[prop].push(item)

            return old
        }, {})
    }

    //#endregion

    //#region Object values functions

    export function getNestedValue<T = any>(path: string, obj: Record<string, any>): T {
        const separator = "."

        return path.split(separator).reduce((old, key) => {
            return old ? old[key] : undefined
        }, obj) as T
    }

    export function setNestedValue(path: string, obj: Record<string, any>, value: any) {
        let [root, nestedPath] = path.split(/\.(.*)/s)

        if (!obj[root] && nestedPath) {
            obj[root] = {}
        }

        obj[root] = nestedPath ? setNestedValue(nestedPath, obj[root], value) : value

        return obj
    }

    export function removeNestedValue(path: string, obj: Record<string, any>) {
        let [root, nestedPath] = path.split(/\.(.*)/)

        if (!obj[root]) {
            return obj
        }

        if (nestedPath) {
            obj[root] = removeNestedValue(nestedPath, obj[root])
        } else {
            delete obj[root]
        }

        return obj
    }

    //#endregion

    //#region Array functions

    export function insertIntoIndex<T>(array: T[], item: T, index: number) {
        return [
            ...array.slice(0, index),
            item,
            ...array.slice(index)
        ]
    }

    export function spreadIntoIndex<T>(array: T[], item: T[], index: number) {
        return [
            ...array.slice(0, index - 1),
            ...item,
            ...array.slice(index)
        ]
    }

    //#endregion

    //#region Frame functions

    export function configEnv() {
        config({ path: process.env.NODE_ENV === "test" ? "./.env.test" : "./.env" })
    }

    export async function getConstants(): Promise<Constants> {
        let jsonConstants = await fs.readFile(path.resolve(process.cwd(), "Utils", "constants.json"))

        if (!jsonConstants) throw new Error(`JSON de constantes não foi encontrado no diretório ${path.resolve(process.cwd(), "Utils", "constants.json")}`)

        if (jsonConstants instanceof Buffer) {
            return JSON.parse(jsonConstants.toString())
        }

        return JSON.parse(jsonConstants)
    }

    //#endregion
}

export interface Constants {
    MssqlMaxParameters: number
    GroupTypes: {
        "Root": number
        "White Collar": number
        "Manager": number
        "Blue Collar": number
    }
    logs: {
        routeErros: boolean
        rotine: boolean
    }
}