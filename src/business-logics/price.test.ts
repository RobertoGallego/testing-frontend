import { describe, expect, it } from 'vitest'

import { MOCK_EURO, MOCK_SWISS_FRANC } from '@/testing/mocks'

import { displayCurrencyUnit, getPriceDisplay, getPricePerUnitDisplay, roundPrice } from './price'

describe('roundPrice()', () => {
  it('should round to 2 decimals', () => {
    expect(roundPrice(3.14159)).toBe(3.14)
  })

  it('should round half up, even when the float is stored just below the half', () => {
    expect(1.005 * 100).toBeLessThan(100.5)

    expect(roundPrice(1.005)).toBe(1.01)
    expect(roundPrice(12.345)).toBe(12.35)
  })

  it('should keep an integer as it is', () => {
    expect(roundPrice(12)).toBe(12)
  })
})

describe('getPriceDisplay()', () => {
  it('should return the price with 2 decimals and its currency', () => {
    expect(getPriceDisplay({ price: 12, currency: MOCK_EURO })).toBe('12.00 €')
  })

  it('should return the price alone, given no currency', () => {
    expect(getPriceDisplay({ price: 12 })).toBe('12.00')
  })

  it('should keep the currency, given a price of 0', () => {
    expect(getPriceDisplay({ price: 0, currency: MOCK_EURO })).toBe('0.00 €')
  })
})

describe('displayCurrencyUnit()', () => {
  it('should return an empty string, given no currency', () => {
    expect(displayCurrencyUnit()).toBe('')
  })

  it('should return the symbol, given a currency with a symbol', () => {
    expect(displayCurrencyUnit(MOCK_EURO)).toBe('€')
  })

  it('should fall back to the code, given a currency with an empty symbol', () => {
    expect(displayCurrencyUnit(MOCK_SWISS_FRANC)).toBe('CHF')
  })
})

describe('getPricePerUnitDisplay()', () => {
  it('should append the unit to the price display', () => {
    expect(getPricePerUnitDisplay(4.5, MOCK_EURO, 'kg')).toBe('4.50 €/kg')
  })
})
