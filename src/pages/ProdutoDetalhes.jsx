
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { buscarProdutoPorId } from '../services/produtosService'
import { useCarrinho } from '../context/CarrinhoContext'

function ProdutoDetalhes() {
  const { id } = useParams()
  const { adicionarItem } = useCarrinho()

  const [produto, setProduto] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')
  const [mensagem, setMensagem] = useState('')

  useEffect(() => {
    async function carregarProduto() {
      setCarregando(true)
      setErro('')
      setProduto(null)

      try {
        const dados = await buscarProdutoPorId(id)
        setProduto(dados)
      } catch (error) {
        setErro(error.message)
      } finally {
        setCarregando(false)
      }
    }

    carregarProduto()
  }, [id])

  function handleAdicionarCarrinho() {
    adicionarItem(produto)
    setMensagem('Produto adicionado ao carrinho!')
  }

  if (carregando) {
    return <main className="page">
      <div className="container">
        <p>Carregando detalhes do produto...</p>
      </div>
    </main>
  }

  if (erro || !produto) {
    return (
      <main className="page">
        <div className="container">
          <h1>Produto não encontrado</h1>
          <p>Não foi possível localizar este produto.</p>
          <Link to="/produtos">Voltar ao catálogo</Link>
        </div>
      </main>
    )
  }

  return (
    <main className="page">
      <div className="container produto-detalhes">
        <Link to="/produtos">← Voltar ao catálogo</Link>

        <section>
          <img
            src={produto.imagem}
            alt={produto.nome}
          />

          <div>
            <p>{produto.categoria}</p>
            <h1>{produto.nome}</h1>
            <p>{produto.descricao}</p>

            <h2>
              {produto.preco.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL',
              })}
            </h2>

            <p>
              Estoque disponível: {produto.estoque} unidades
            </p>

            {produto.estoque > 0 ? (
              <button
                className="button button--primary"
                type="button"
                onClick={handleAdicionarCarrinho}
              >
                Adicionar ao carrinho
              </button>
            ) : (
              <button
                className="button button--primary"
                type="button"
                disabled
              >
                Produto indisponível
              </button>
            )}

            <p
              className="produto-detalhes__mensagem"
              role="status"
              aria-live="polite"
            >
              {mensagem || '\u00a0'}
            </p>

            <p>
              <Link to="/carrinho" className="produto-detalhes__link-carrinho">Ver carrinho</Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}

export default ProdutoDetalhes
