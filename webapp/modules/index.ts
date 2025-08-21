import { baseModuleRoutes } from "./base"
import { BibliotecaModuleRoutes } from "./Biblioteca"
import { CantinaModuleRoutes } from "./Cantina"

export const modulesRoutes: FrameRoute[] = [
    ...baseModuleRoutes,
    ...BibliotecaModuleRoutes,
    ...CantinaModuleRoutes
]

export interface FrameRoute {
    pattern: string
    name: string
    viewId: string
    view: string
}