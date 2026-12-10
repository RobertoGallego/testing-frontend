import { snakeCasifyKeys } from '@/api/caseConverters'
import type { Product, ProductPrice } from '@/types'

import { MOCK_EURO } from './currency'

export const MOCK_PRICE_KG: ProductPrice = {
  unitId: 'kg',
  price: 4.5,
  kgPerUnit: 1,
  piecesPerCrate: null,
}

export const MOCK_PRICE_CRATE: ProductPrice = {
  unitId: 'crate',
  price: 24,
  kgPerUnit: 6,
  piecesPerCrate: 12,
}

export const MOCK_PRICE_PIECE_WITHOUT_WEIGHT: ProductPrice = {
  unitId: 'piece',
  price: 0.5,
  kgPerUnit: 0,
  piecesPerCrate: null,
}

export const MOCK_PRODUCT: Product = {
  id: 1,
  name: 'Cherry tomatoes',
  stockInKg: 20,
  currency: MOCK_EURO,
  prices: [MOCK_PRICE_KG, MOCK_PRICE_CRATE],
}

export const MOCK_API_PRODUCT = snakeCasifyKeys(MOCK_PRODUCT)
