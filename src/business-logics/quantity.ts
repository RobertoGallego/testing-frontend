import type { ProductPrice } from '@/types'

export const roundQuantity = (quantity: number) =>
  Number(`${Math.round(Number(`${quantity}e3`))}e-3`)

export const convertToKg = (quantity: number, { kgPerUnit }: ProductPrice) =>
  roundQuantity(quantity * kgPerUnit)

export const getAvailableQuantity = (stockInKg: number, price: ProductPrice) => {
  if (price.unitId === 'kg') {
    return stockInKg
  }

  if (!price.kgPerUnit) {
    return 0
  }

  return Math.floor(stockInKg / price.kgPerUnit)
}
