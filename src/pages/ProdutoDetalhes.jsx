
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { buscarProdutoPorId } from '../services/produtosService'

function ProdutoDetalhes() {
  const { id } = useParams()

  const [produto, setProduto] = useState(null)
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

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

  if (carregando) {
    return <p>Carregando detalhes do produto...</p>
  }

  if (erro || !produto) {
    return (
      <main>
        <h1>Produto não encontrado</h1>
        <p>Não foi possível localizar este produto.</p>
        <Link to="/produtos">Voltar ao catálogo</Link>
      </main>
    )
  }

  return (
    <main className="produto-detalhes">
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
        </div>
      </section>
    </main>
  )
}

export default ProdutoDetalhes

