import { useEffect, useMemo, useState } from "react";
import { buscarProdutos } from "../services/produtosService";
import ProdutoCard from "../components/ProdutoCard";
import { filtrarProdutos } from "../utils/filtrarProdutos";

function Produtos() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [termo, setTermo] = useState("");

  useEffect(() => {
    async function carregarProdutos() {
      try {
        const dados = await buscarProdutos();
        setProdutos(dados);
      } catch (error) {
        setErro(error.message);
      } finally {
        setCarregando(false);
      }
    }

    carregarProdutos();
  }, []);

  const produtosFiltrados = useMemo(
    () => filtrarProdutos(produtos, termo),
    [produtos, termo],
  );

  if (carregando) {
    return <p>Carregando produtos...</p>;
  }

  if (erro) {
    return <p role="alert">{erro}</p>;
  }

  if (produtos.length === 0) {
    return <p>Nenhum produto disponível no momento.</p>;
  }

  return (
    <main className="container">
      <h1>Nosso Catálogo de Produtos</h1>

      <div className="barra-pesquisa">
        <input
          type="text"
          placeholder="Pesquisar produtos pelo nome..."
          value={termo}
          onChange={(e) => setTermo(e.target.value)}
          aria-label="Pesquisar produtos"
        />

        {termo && (
          <button type="button" onClick={() => setTermo("")}>
            Limpar pesquisa
          </button>
        )}
      </div>

      <section className="catalogo-produtos">
        {produtosFiltrados.length > 0 ? (
          produtosFiltrados.map((produto) => (
            <ProdutoCard key={produto.id} produto={produto} />
          ))
        ) : (
          <p>Nenhum produto encontrado para "{termo}".</p>
        )}
      </section>
    </main>
  );
}

export default Produtos;
