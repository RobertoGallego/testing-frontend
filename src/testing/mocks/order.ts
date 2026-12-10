import { snakeCasifyKeys } from '@/api/caseConverters'
import type { Order } from '@/types'

import { MOCK_PRODUCT } from './product'

export const MOCK_ORDER_DRAFT: Order = {
  id: 100,
  customerName: 'Green Corner Bistro',
  status: 'draft',
  deliveryDate: '2026-12-14',
  lines: [{ productId: MOCK_PRODUCT.id, unitId: 'kg', quantity: 3 }],
}

export const MOCK_ORDER_CONFIRMED: Order = {
  id: 101,
  customerName: 'Fresh Market Hall',
  status: 'confirmed',
  deliveryDate: '2026-12-15',
  lines: [{ productId: MOCK_PRODUCT.id, unitId: 'crate', quantity: 2 }],
}

export const MOCK_ORDERS = [MOCK_ORDER_DRAFT, MOCK_ORDER_CONFIRMED]

export const MOCK_API_ORDERS = snakeCasifyKeys(MOCK_ORDERS)
