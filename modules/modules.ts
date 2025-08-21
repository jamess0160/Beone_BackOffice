import { BaseModule } from "../modules/Base";
import { BibliotecaModule } from "../modules/Biblioteca";
import { CantinaModule } from "./Cantina";

export const modules = [
    ...BaseModule,
    ...BibliotecaModule,
    ...CantinaModule,
]