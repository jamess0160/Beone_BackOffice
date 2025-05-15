import * as momentfn from "moment";
import * as Axios from "axios"
import * as chartjs from 'chart.js'
import * as socket from 'socket.io-client'
import { MenuCabecalhoProxy } from "bti_framework/modules/base/pages/app/src/menuCabecalho";
import { MenuInicialProxy } from "bti_framework/modules/base/pages/menuInicial/src/menuInicial";

declare global {
    const axios: Axios.Axios
    const axiosInstance: typeof Axios
    declare function md5(param: string): string
    declare class Chart extends chartjs.Chart { }
    declare function io(...params: Parameters<typeof socket.io>): ReturnType<typeof socket.io>
    interface Window {
        MenuCabecalhoProxy: MenuCabecalhoProxy
        MenuInicialProxy: MenuInicialProxy
    }
}

declare module "moment" {
    import momentStatic = require("moment");
    export = momentStatic;
}