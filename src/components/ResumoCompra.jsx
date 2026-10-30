
import { useCarrinho } from '../context/CarrinhoContext'

function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

function ResumoCompra() {
  const { quantidadeTotal, valorTotal } = useCarrinho()

  return (
    <aside className="summary-card" aria-label="Resumo da compra">
      <div className="summary-row">
        <span>Itens</span>
        <strong>{quantidadeTotal}</strong>
      </div>

      <div className="summary-row summary-row--total">
        <span>Total</span>
        <strong>{formatarMoeda(valorTotal)}</strong>
      </div>
    </aside>
  )
}

export default ResumoCompra
