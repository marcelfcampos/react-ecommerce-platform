
import PropTypes from 'prop-types'
import { useCarrinho } from '../context/CarrinhoContext'

function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

function ItemCarrinho({ produto }) {
  const { alterarQuantidade, removerItem } = useCarrinho()

  const subtotal = produto.preco * produto.quantidade

  return (
    <article className="cart-item">
      <div className="cart-item__info">
        <h2>{produto.nome}</h2>
        <p>Preço unitário: {formatarMoeda(produto.preco)}</p>
      </div>

      <div className="cart-item__quantity">
        <span>Quantidade</span>

        <div>
          <button
            type="button"
            onClick={() =>
              alterarQuantidade(produto.id, produto.quantidade - 1)
            }
            disabled={produto.quantidade <= 1}
            aria-label={`Diminuir quantidade de ${produto.nome}`}
          >
            −
          </button>

          <strong>{produto.quantidade}</strong>

          <button
            type="button"
            onClick={() =>
              alterarQuantidade(produto.id, produto.quantidade + 1)
            }
            disabled={produto.quantidade >= produto.estoque}
            aria-label={`Aumentar quantidade de ${produto.nome}`}
          >
            +
          </button>
        </div>
      </div>

      <div className="cart-item__subtotal">
        <span>Subtotal</span>
        <strong>{formatarMoeda(subtotal)}</strong>
      </div>

      <button
        type="button"
        onClick={() => removerItem(produto.id)}
        aria-label={`Remover ${produto.nome} do carrinho`}
      >
        Remover
      </button>
    </article>
  )
}

ItemCarrinho.propTypes = {
  produto: PropTypes.shape({
    id: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
    ]).isRequired,
    nome: PropTypes.string.isRequired,
    preco: PropTypes.number.isRequired,
    quantidade: PropTypes.number.isRequired,
    estoque: PropTypes.number.isRequired,
  }).isRequired,
}

export default ItemCarrinho
