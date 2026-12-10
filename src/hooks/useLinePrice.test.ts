import { beforeEach, describe, expect, it, vi } from 'vitest'

import * as UnitsQueries from '@/queries/units'
import { MOCK_PRODUCT, MOCK_UNITS, renderHook } from '@/testing'

import { useLinePrice } from './useLinePrice'

describe('useLinePrice()', () => {
  beforeEach(() => {
    vi.spyOn(UnitsQueries, 'useUnitsQuery').mockReturnValue({
      status: 'success',
      data: MOCK_UNITS,
      error: undefined,
    })
  })

  it('should multiply the price of the selected unit by the quantity', () => {
    const { result } = renderHook(() => useLinePrice(MOCK_PRODUCT, 'kg', 2.5))

    expect(result.current.total).toBe(11.25)
  })

  it('should use the price of the selected unit, not the first one', () => {
    const { result } = renderHook(() => useLinePrice(MOCK_PRODUCT, 'crate', 2))

    expect(result.current.total).toBe(48)
  })

  it('should label the unit price with the short name of the unit', () => {
    const { result } = renderHook(() => useLinePrice(MOCK_PRODUCT, 'crate', 1))

    expect(result.current.unitPriceLabel).toBe('24.00 €/crt')
  })

  it('should fall back to the unit id, while the units are loading', () => {
    vi.spyOn(UnitsQueries, 'useUnitsQuery').mockReturnValue({
      status: 'loading',
      data: undefined,
      error: undefined,
    })

    const { result } = renderHook(() => useLinePrice(MOCK_PRODUCT, 'crate', 1))

    expect(result.current.unitPriceLabel).toBe('24.00 €/crate')
  })

  it('should return a total of 0, given a unit the product is not sold in', () => {
    const { result } = renderHook(() => useLinePrice(MOCK_PRODUCT, 'piece', 3))

    expect(result.current).toStrictEqual({ total: 0, unitPriceLabel: '' })
  })
})
