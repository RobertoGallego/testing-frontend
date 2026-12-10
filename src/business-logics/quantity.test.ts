import { describe, expect, it } from 'vitest'

import { MOCK_PRICE_CRATE, MOCK_PRICE_KG, MOCK_PRICE_PIECE_WITHOUT_WEIGHT } from '@/testing/mocks'

import { convertToKg, getAvailableQuantity } from './quantity'

describe('convertToKg()', () => {
  it('should keep the quantity, given a price in kg', () => {
    expect(convertToKg(2.5, MOCK_PRICE_KG)).toBe(2.5)
  })

  it('should multiply by the weight of the unit, given a price per crate', () => {
    expect(convertToKg(2, MOCK_PRICE_CRATE)).toBe(12)
  })

  it('should not leak float noise into the result', () => {
    expect(0.1 * 3).not.toBe(0.3)

    expect(convertToKg(0.1, { ...MOCK_PRICE_KG, kgPerUnit: 3 })).toBe(0.3)
  })
})

describe('getAvailableQuantity()', () => {
  it('should return the whole stock, given a price in kg', () => {
    expect(getAvailableQuantity(20, MOCK_PRICE_KG)).toBe(20)
  })

  it('should only count full units, given a price per crate', () => {
    expect(getAvailableQuantity(20, MOCK_PRICE_CRATE)).toBe(3)
  })

  it('should return 0, given a unit without a known weight', () => {
    expect(getAvailableQuantity(20, MOCK_PRICE_PIECE_WITHOUT_WEIGHT)).toBe(0)
  })
})
