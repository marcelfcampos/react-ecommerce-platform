
import { useState } from 'react'
import { simularPagamento } from '../utils/pagamento'

export function usePagamento() {
  const [processando, setProcessando] = useState(false)

  async function processarCompra(numeroCartao) {
    setProcessando(true)

    try {
      const aprovado = await new Promise((resolve) => {
        setTimeout(() => {
          resolve(simularPagamento(numeroCartao))
        }, 1500)
      })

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
