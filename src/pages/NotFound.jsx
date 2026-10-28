
import { Link } from "react-router-dom";
import logo from "../assets/img/logo.svg";

function NotFound() {
  return (
    <main className="page">
      <div className="container">
        <header className="header">
          <img className="logo" src={logo} alt="Checkout React" />

          <div>
            <p className="eyebrow">ERRO 404</p>
            <h1>Página não encontrada</h1>
            <p className="subtitle">
              Desculpe, a página que você procura não existe
              ou foi movida.
            </p>
          </div>
        </header>

        <section className="empty-cart">
          <h2>Ops! Perdemos essa página.</h2>
          <p>
            Verifique o endereço digitado ou volte ao catálogo
            para continuar comprando.
          </p>

          <Link className="button button--primary" to="/produtos">
            Voltar ao catálogo
          </Link>
        </section>
      </div>
    </main>
  );
}

export default NotFound;
