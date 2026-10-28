import { Link, NavLink } from "react-router-dom";
import { useCarrinho } from "../context/CarrinhoContext";
import logo from "../assets/img/logo.svg";

function Header() {
  const { quantidadeTotal } = useCarrinho();

  return (
    <header className="site-header">
      <div className="site-header__container">
        <Link
          to="/produtos"
          className="site-header__logo"
          aria-label="Checkout React - Início"
        >
          <img src={logo} alt="Checkout React" />
        </Link>

        <nav className="site-header__nav" aria-label="Navegação principal">
          <NavLink to="/produtos">Produtos</NavLink>

          <NavLink to="/carrinho" className="site-header__cart">
            Carrinho
            <span
              className="site-header__count"
              aria-label={`${quantidadeTotal} itens`}
            >
              {quantidadeTotal}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
