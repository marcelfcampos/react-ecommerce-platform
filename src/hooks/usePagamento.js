
import { useState } from 'react'
import { simularPagamento } from '../utils/pagamento'
import { useCarrinho } from '../context/CarrinhoContext'

export function usePagamento() {
  const [processando, setProcessando] = useState(false)
  const { limparCarrinho } = useCarrinho()

  async function processarCompra(numeroCartao) {
    setProcessando(true)

    try {
      const aprovado = await new Promise((resolve) => {
        setTimeout(() => {
          resolve(simularPagamento(numeroCartao))
        }, 1500)
      })

      if (aprovado) {
        limparCarrinho()
      }

      return aprovado
    } finally {
      setProcessando(false)
    }
  }

  return {
    processando,
    processarCompra,
  }
}
