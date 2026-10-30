export function filtrarProdutos(produtos, termo) {
  const pesquisa = termo.trim().toLowerCase()

  if (!pesquisa) {
    return produtos
  }

  return produtos.filter((produto) =>
    produto.nome.toLowerCase().includes(pesquisa)
  )
}