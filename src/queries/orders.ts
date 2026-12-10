import type { Order } from '@/types'

import { generateQueries } from './generator'

export const { useAllEntitiesQuery: useOrdersQuery } = generateQueries<Order>('orders')
