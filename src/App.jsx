
import { Routes, Route, Navigate } from 'react-router-dom'

import { CarrinhoProvider } from './context/CarrinhoContext'

import Produtos from './pages/Produtos'
import ProdutoDetalhes from './pages/ProdutoDetalhes'
import Carrinho from './pages/Carrinho'
import Pagamento from './pages/Pagamento'
import Sucesso from './pages/Sucesso'
import Falha from './pages/Falha'

function App() {
  return (
    <CarrinhoProvider>
      <Routes>
        <Route
          path="/"
          element={<Navigate to="/produtos" replace />}
        />

        <Route path="/produtos" element={<Produtos />} />

        <Route
          path="/produtos/:id"
          element={<ProdutoDetalhes />}
        />

        <Route path="/carrinho" element={<Carrinho />} />

        <Route path="/pagamento" element={<Pagamento />} />

        <Route path="/sucesso" element={<Sucesso />} />

        <Route path="/falha" element={<Falha />} />

        <Route
          path="*"
          element={<Navigate to="/produtos" replace />}
        />
      </Routes>
    </CarrinhoProvider>
  )
}

export default App
