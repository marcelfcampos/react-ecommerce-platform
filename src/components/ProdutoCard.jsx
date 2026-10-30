import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { useCarrinho } from '../context/CarrinhoContext';

const classesImagem = {
  'teclado.avif': 'produto-card-img--teclado',
  'mouse.avif': 'produto-card-img--mouse',
  'headset-aw.avif': 'produto-card-img--headset',
  'monitor.avif': 'produto-card-img--monitor',
  'webcam.avif': 'produto-card-img--webcam',
  'caixa-som.avif': 'produto-card-img--caixa-som',
  'ssd.png': 'produto-card-img--ssd',
  'notebook.avif': 'produto-card-img--notebook',
  'microfone-usb.avif': 'produto-card-img--microfone',
  'mouse-pad.png': 'produto-card-img--mouse-pad',
  'suporte-monitor.avif': 'produto-card-img--suporte-monitor',
  'hub-usb.avif': 'produto-card-img--hub-usb',
};

function obterClasseImagem(imagem) {
  const arquivo = imagem.split('/').pop();
  return classesImagem[arquivo] || '';
}

function ProdutoCard({ produto }) {
  const { adicionarItem } = useCarrinho();
  const semEstoque = produto.estoque <= 0;

  return (
    <article className="produto-card">
      <img
        src={produto.imagem}
        alt={produto.nome}
        className={obterClasseImagem(produto.imagem)}
        onError={(event) => {
          event.currentTarget.style.visibility = 'hidden';
        }}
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

        <button
          type="button"
          onClick={() => adicionarItem(produto)}
          disabled={semEstoque}
          aria-label={`Adicionar ${produto.nome} ao carrinho`}
        >
          {semEstoque ? 'Sem estoque' : 'Adicionar ao carrinho'}
        </button>

        <Link to="/carrinho" className="produto-card__link-carrinho">
          Ver carrinho
        </Link>
      </div>
    </article>
  );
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
};

export default ProdutoCard;
