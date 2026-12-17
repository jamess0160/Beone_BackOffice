import { ConsultaLivrosTypes } from "./types"

/** Cor (ValueState) do status do livro, usada na tabela (desktop) e na lista (mobile). */
export function statusState(status?: ConsultaLivrosTypes.TableData['Status']) {
    if (status === "Disponivel") {
        return "Success"
    }

    if (status === "Emprestado") {
        return "Error"
    }

    if (status === "Reservado") {
        return "Warning"
    }

    return "None"
}

/** "Nome" com uma reserva, "Nome (+N)" com mais de uma, vazio sem reservas. */
export function reservesText(reserves?: ConsultaLivrosTypes.BookReserve[]) {
    if (!reserves || reserves.length === 0) {
        return ""
    }

    if (reserves.length === 1) {
        return reserves[0].MemberName
    }

    return `${reserves[0].MemberName} (+${reserves.length - 1})`
}
