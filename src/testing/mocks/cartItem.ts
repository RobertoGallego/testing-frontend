import { snakeCasifyKeys } from '@/api/caseConverters'
import type { CartItem } from '@/types'

import { MOCK_PRODUCT } from './product'

export const MOCK_CART_ITEM: CartItem = {
  id: 10,
  productId: MOCK_PRODUCT.id,
  unitId: 'crate',
  quantity: 2,
}

export const MOCK_API_CART_ITEM = snakeCasifyKeys(MOCK_CART_ITEM)
