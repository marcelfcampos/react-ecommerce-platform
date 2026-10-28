
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { useCarrinho } from '../context/CarrinhoContext'

function ProdutoCard({ produto }) {
  const { adicionarItem } = useCarrinho()

  const semEstoque = produto.estoque <= 0

  return (
    <article className="produto-card">
      <img src={produto.imagem} alt={produto.nome} className={produto.imagem.includes("teclado.avif") ? "produto-card-img--teclado" : produto.imagem.includes("mouse.avif") ? "produto-card-img--mouse" : produto.imagem.includes("headset-aw.avif") ? "produto-card-img--headset" : produto.imagem.includes("monitor.avif") ? "produto-card-img--monitor" : produto.imagem.includes("webcam.avif") ? "produto-card-img--webcam" : produto.imagem.includes("caixa-som.avif") ? "produto-card-img--caixa-som" : produto.imagem.includes("ssd.png") ? "produto-card-img--ssd" : produto.imagem.includes("notebook.avif") ? "produto-card-img--notebook" : produto.imagem.includes("microfone-usb.avif") ? "produto-card-img--microfone" : produto.imagem.includes("mouse-pad.png") ? "produto-card-img--mouse-pad" : produto.imagem.includes("suporte-monitor.avif") ? "produto-card-img--suporte-monitor" : produto.imagem.includes("hub-usb.avif") ? "produto-card-img--hub-usb" : ""} />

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

        <button
          type="button"
          onClick={() => adicionarItem(produto)}
          disabled={semEstoque}
        >
          {semEstoque ? 'Sem estoque' : 'Adicionar ao carrinho'}
        </button>

        <Link to="/carrinho">Ver carrinho</Link>
      </div>
    </article>
  )
}

ProdutoCard.propTypes = {
  produto: PropTypes.shape({
    id: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
    ]).isRequired,
    nome: PropTypes.string.isRequired,
    descricao: PropTypes.string.isRequired,
    preco: PropTypes.number.isRequired,
    categoria: PropTypes.string.isRequired,
    imagem: PropTypes.string.isRequired,
    estoque: PropTypes.number.isRequired,
  }).isRequired,
}

export default ProdutoCard
