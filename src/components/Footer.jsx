function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__container">
        <p>© {new Date().getFullYear()} Checkout React.</p>
        <p>Projeto desenvolvido para a avaliação SCTEC.</p>
      </div>
    </footer>
  );
}

export default Footer;
