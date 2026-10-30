import { createContext, useContext, useState } from "react";
import { calcularResumoCarrinho } from "../utils/calcularResumoCarrinho";

const CarrinhoContext = createContext(null);

export function CarrinhoProvider({ children }) {
  const [itens, setItens] = useState([]);

  function adicionarItem(produto) {
    setItens((itensAtuais) => {
      const itemExistente = itensAtuais.find((item) => item.id === produto.id);

      if (itemExistente) {
        if (itemExistente.quantidade >= produto.estoque) {
          return itensAtuais;
        }

        return itensAtuais.map((item) =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item,
        );
      }

      if (produto.estoque <= 0) {
        return itensAtuais;
      }

      return [...itensAtuais, { ...produto, quantidade: 1 }];
    });
  }

  function alterarQuantidade(id, novaQuantidade) {
    setItens((itensAtuais) =>
      itensAtuais.map((item) =>
        item.id === id
          ? {
              ...item,
              quantidade: Math.min(item.estoque, Math.max(1, novaQuantidade)),
            }
          : item,
      ),
    );
  }

  function removerItem(id) {
    setItens((itensAtuais) => itensAtuais.filter((item) => item.id !== id));
  }

  function limparCarrinho() {
    setItens([]);
  }

  const { quantidadeTotal, valorTotal } = calcularResumoCarrinho(itens);

  return (
    <CarrinhoContext.Provider
      value={{
        itens,
        adicionarItem,
        alterarQuantidade,
        removerItem,
        limparCarrinho,
        quantidadeTotal,
        valorTotal,
      }}
    >
      {children}
    </CarrinhoContext.Provider>
  );
}

export function useCarrinho() {
  const contexto = useContext(CarrinhoContext);

  if (!contexto) {
    throw new Error(
      "useCarrinho deve ser utilizado dentro de CarrinhoProvider.",
    );
  }

  return contexto;
}
