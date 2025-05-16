import { baseModuleRoutes } from "./base"
import { BibliotecaModuleRoutes } from "./Biblioteca"

export const modulesRoutes: FrameRoute[] = [
    ...baseModuleRoutes,
    ...BibliotecaModuleRoutes,
]

export interface FrameRoute {
    pattern: string
    name: string
    viewId: string
    view: string
}