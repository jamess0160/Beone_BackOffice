import { Biblioteca_Subscriptions_route } from "./routes/Subscriptions/Subscriptions.route";
import { Biblioteca_Categories_route } from "./routes/Categories/Categories.route";
import { Biblioteca_Authors_route } from "./routes/Authors/Authors.route";
import { Biblioteca_Books_route } from "./routes/Books/Books.route";
import { Biblioteca_BookBorrows_route } from "./routes/BookBorrows/BookBorrows.route";
import { Biblioteca_LateFines_route } from "./routes/LateFines/LateFines.route";
import { Biblioteca_BookReserves_route } from "./routes/BookReserves/BookReserves.route";

export const BibliotecaModule = [
	Biblioteca_Subscriptions_route,
	Biblioteca_Categories_route,
	Biblioteca_Authors_route,
	Biblioteca_Books_route,
	Biblioteca_BookBorrows_route,
	Biblioteca_LateFines_route,
	Biblioteca_BookReserves_route,
];
