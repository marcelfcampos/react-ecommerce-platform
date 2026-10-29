export function calcularResumoCarrinho(itens) {
    return itens.reduce(
        (resumo, item) => ({
            quantidadeTotal: resumo.quantidadeTotal + item.quantidade,
            valorTotal: resumo.valorTotal + item.preco * item.quantidade,
        }),
        {
            quantidadeTotal: 0,
            valorTotal: 0,
        }
    );
}