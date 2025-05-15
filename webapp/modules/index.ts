import { baseModuleRoutes } from "./base"
import { mesModuleRoutes } from "./MES"

export const modulesRoutes: FrameRoute[] = [
    ...baseModuleRoutes,
    // ...mesModuleRoutes,
]

export interface FrameRoute {
    pattern: string
    name: string
    viewId: string
    view: string
}