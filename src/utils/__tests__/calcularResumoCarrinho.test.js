
import { describe, expect, it } from "vitest";
import { calcularResumoCarrinho } from "../calcularResumoCarrinho";

describe("calcularResumoCarrinho", () => {
    it("deve calcular a quantidade e o valor total dos produtos", () => {
        const itens = [
            { id: "1", nome: "Teclado", preco: 200, quantidade: 2 },
            { id: "2", nome: "Mouse", preco: 100, quantidade: 3 },
        ];

        const resultado = calcularResumoCarrinho(itens);

        expect(resultado).toEqual({
            quantidadeTotal: 5,
            valorTotal: 700,
        });
    });

    it("deve retornar valores zerados quando o carrinho estiver vazio", () => {
        const resultado = calcularResumoCarrinho([]);

        expect(resultado).toEqual({
            quantidadeTotal: 0,
            valorTotal: 0,
        });
    });

    it("deve calcular corretamente o total de um único produto", () => {
        const itens = [
            { id: "1", nome: "Notebook", preco: 3500, quantidade: 1 },
        ];

        const resultado = calcularResumoCarrinho(itens);

        expect(resultado).toEqual({
            quantidadeTotal: 1,
            valorTotal: 3500,
        });
    });
});
