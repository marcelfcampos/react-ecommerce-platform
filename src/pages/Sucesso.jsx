import { useEffect } from "react";
import { Link, useLocation, Navigate } from "react-router-dom";
import { useCarrinho } from "../context/CarrinhoContext";

function Sucesso() {
  const location = useLocation();
  const { limparCarrinho } = useCarrinho();
  const pedido = location.state?.pedido;

  useEffect(() => {
    if (pedido) {
      limparCarrinho();
    }
    // Executa a limpeza somente quando a página de sucesso é carregada.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!pedido) {
    return <Navigate to="/produtos" replace />;
  }

  return (
    <main className="page page--center">
      <section className="result-card result-card--success">
        <div className="result-icon" aria-hidden="true">
          ✓
        </div>

        <p className="eyebrow">PAGAMENTO CONCLUÍDO</p>

        <h1>Compra aprovada!</h1>

        <p>
          Sua compra foi processada com sucesso. Esta confirmação faz parte da
          simulação realizada no navegador.
        </p>

        <div className="order-summary">
          <h2>Resumo do pedido</h2>

          <p>
            <strong>Data:</strong> {pedido.data}
          </p>

          <p>
            <strong>Quantidade de itens:</strong> {pedido.quantidadeTotal}
          </p>

          <p>
            <strong>Total pago:</strong>{" "}
            {pedido.valorTotal.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </p>

          <ul className="order-items">
            {pedido.itens.map((item) => (
              <li key={item.id}>
                {item.nome} — {item.quantidade} unidade(s)
              </li>
            ))}
          </ul>
        </div>

        <Link className="button button--primary button--full" to="/produtos">
          Voltar aos produtos
        </Link>
      </section>
    </main>
  );
}

export default Sucesso;
