
import { Link } from 'react-router-dom'
import { useCarrinho } from '../context/CarrinhoContext'
import ItemCarrinho from '../components/ItemCarrinho'
import ResumoCompra from '../components/ResumoCompra'
import logo from '../assets/img/logo.svg'

function Carrinho() {
  const { itens } = useCarrinho()

  return (
    <main className="page">
      <div className="container">
        <header className="header">
          <img className="logo" src={logo} alt="Checkout React" />

          <div>
            <p className="eyebrow">CHECKOUT</p>
            <h1>Seu carrinho</h1>
            <p className="subtitle">
              Confira os produtos antes de finalizar a compra.
            </p>
          </div>
        </header>

        {itens.length === 0 ? (
          <section className="empty-cart">
            <h2>Seu carrinho está vazio</h2>
            <p>Adicione produtos ao carrinho para continuar sua compra.</p>
            <Link
              className="button button--primary"
              to="/produtos"
            >
              Ver produtos
            </Link>
          </section>
        ) : (
          <section className="checkout-layout">
            <div className="products-list" aria-label="Produtos do carrinho">
              {itens.map((produto) => (
                <ItemCarrinho key={produto.id} produto={produto} />
              ))}
            </div>

            <div>
              <ResumoCompra />

              <Link
                className="button button--primary button--full"
                to="/pagamento"
              >
                Finalizar compra
              </Link>
            </div>
          </section>
        )}
      </div>
    </main>
  )
}

export default Carrinho
