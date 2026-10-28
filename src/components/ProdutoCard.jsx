import { Link } from 'react-router-dom'

function ProdutoCard({ produto }) {
  return (
    <article className="produto-card">
      <img
        src={produto.imagem}
        alt={produto.nome}
      />

      <div className="produto-card-info">
        <span>{produto.categoria}</span>

        <h2>{produto.nome}</h2>

        <p>
          {produto.preco.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL',
          })}
        </p>

        <Link to={`/produtos/${produto.id}`}>
          Ver detalhes
        </Link>
      </div>
    </article>
  )
}

export default ProdutoCard