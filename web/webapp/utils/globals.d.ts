import * as momentfn from "moment";
import * as Axios from "axios"
import * as chartjs from 'chart.js'
import * as socket from 'socket.io-client'
import { ModulesMenuProxy } from "bti_framework/modules/base/utils/modulesMenus";

declare global {
    const axios: Axios.Axios
    const axiosInstance: typeof Axios
    declare function md5(param: string): string
    declare class Chart extends chartjs.Chart { }
    declare function io(...params: Parameters<typeof socket.io>): ReturnType<typeof socket.io>
    interface Window {
        MenuProxy: ModulesMenuProxy
    }
}

declare module "moment" {
    import momentStatic = require("moment");
    export = momentStatic;
}