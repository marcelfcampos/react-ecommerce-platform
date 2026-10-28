
import { describe, it, expect } from 'vitest'
import {
    limparNumeroCartao,
    cartaoTemTodosOsDigitosIguais,
    simularPagamento,
} from '../pagamento'

describe('limparNumeroCartao', () => {
    it('deve remover espaços e caracteres não numéricos', () => {
        expect(limparNumeroCartao('1234 5678-9012 3456')).toBe('1234567890123456')
    })

    it('deve retornar uma string vazia quando não houver número', () => {
        expect(limparNumeroCartao('')).toBe('')
    })
})

describe('cartaoTemTodosOsDigitosIguais', () => {
    it('deve identificar um cartão com 16 dígitos iguais', () => {
        expect(cartaoTemTodosOsDigitosIguais('1111111111111111')).toBe(true)
    })

    it('deve retornar falso para um cartão com dígitos diferentes', () => {
        expect(cartaoTemTodosOsDigitosIguais('1234567890123456')).toBe(false)
    })

    it('deve retornar falso quando o cartão não tiver 16 dígitos', () => {
        expect(cartaoTemTodosOsDigitosIguais('111111')).toBe(false)
    })
})

describe('simularPagamento', () => {
    it('deve aprovar um cartão com dígitos diferentes', () => {
        expect(simularPagamento('1234567890123456')).toBe(true)
    })

    it('deve recusar um cartão com todos os dígitos iguais', () => {
        expect(simularPagamento('1111111111111111')).toBe(false)
    })
})
