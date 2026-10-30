
import { describe, it, expect } from 'vitest'
import { filtrarProdutos } from '../filtrarProdutos'

const produtos = [
    { id: '1', nome: 'Tênis Esportivo' },
    { id: '2', nome: 'Camisa Polo' },
    { id: '3', nome: 'Jaqueta Jeans' },
]

describe('filtrarProdutos', () => {
    it('deve encontrar produtos pelo nome, ignorando maiúsculas e minúsculas', () => {
        const resultado = filtrarProdutos(produtos, 'TÊNIS')

        expect(resultado).toEqual([produtos[0]])
    })

    it('deve retornar todos os produtos quando a pesquisa estiver vazia', () => {
        const resultado = filtrarProdutos(produtos, '  ')

        expect(resultado).toEqual(produtos)
    })

    it('deve retornar uma lista vazia quando não encontrar resultados', () => {
        const resultado = filtrarProdutos(produtos, 'Tablet')

        expect(resultado).toEqual([])
    })
})
