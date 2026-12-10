import { describe, expect, it } from 'vitest'

import { MOCK_PRODUCT, act, renderHook } from '@/testing'
import type { UnitId } from '@/types'

import { QUANTITY_POSITIVE, STOCK_EXCEEDED, useAddToCartForm } from './useAddToCartForm'

const validateQuantity = async (unitId: UnitId, quantity: number) => {
  const { result } = renderHook(() => useAddToCartForm(MOCK_PRODUCT))

  await act(async () => {
    result.current.setValue('unitId', unitId)
    result.current.setValue('quantity', quantity)
    await result.current.trigger()
  })

  return result.current.getFieldState('quantity').error?.message
}

describe('useAddToCartForm()', () => {
  it('should start with the first unit of the product and a quantity of 1', () => {
    const { result } = renderHook(() => useAddToCartForm(MOCK_PRODUCT))

    expect(result.current.getValues()).toStrictEqual({ unitId: 'kg', quantity: 1 })
  })

  it('should accept the whole stock, given a quantity in kg', async () => {
    expect(await validateQuantity('kg', 20)).toBeUndefined()
  })

  it('should reject a quantity above the stock, given a quantity in kg', async () => {
    expect(await validateQuantity('kg', 21)).toBe(STOCK_EXCEEDED)
  })

  it('should check the stock against the selected unit', async () => {
    expect(await validateQuantity('kg', 4)).toBeUndefined()
    expect(await validateQuantity('crate', 4)).toBe(STOCK_EXCEEDED)
  })

  it('should reject a quantity of 0', async () => {
    expect(await validateQuantity('kg', 0)).toBe(QUANTITY_POSITIVE)
  })
})
