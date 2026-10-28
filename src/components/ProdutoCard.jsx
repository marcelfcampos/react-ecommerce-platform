import { Link } from "react-router-dom";
import { useCarrinho } from "../context/CarrinhoContext";

function ProdutoCard({ produto }) {
  const { adicionarItem } = useCarrinho();

  const semEstoque = produto.estoque <= 0;

  return (
    <article className="produto-card">
      <img src={produto.imagem} alt={produto.nome} />

      <div className="produto-card-info">
        <span>{produto.categoria}</span>

        <h2>{produto.nome}</h2>

        <p>
          {produto.preco.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })}
        </p>

        <Link to={`/produtos/${produto.id}`}>Ver detalhes</Link>

        <button
          type="button"
          onClick={() => adicionarItem(produto)}
          disabled={semEstoque}
        >
          {semEstoque ? "Sem estoque" : "Adicionar ao carrinho"}
        </button>

        <Link to="/carrinho">Ver carrinho</Link>
      </div>
    </article>
  );
}

export default ProdutoCard;
