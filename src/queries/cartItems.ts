import type { CartItem, CartItemPayload } from '@/types'

import { generateQueries } from './generator'

export const { usePostEntity: usePostCartItem } = generateQueries<CartItem, CartItemPayload>(
  'cart_items'
)
