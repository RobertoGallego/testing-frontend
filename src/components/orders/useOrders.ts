import { useOrdersQuery } from '@/queries/orders'
import type { Order } from '@/types'

export interface UseOrdersResult {
  isLoading: boolean
  isError: boolean
  orders: Order[]
}

export const useOrders = (): UseOrdersResult => {
  const { status, data: orders = [] } = useOrdersQuery()

  return {
    isLoading: status === 'loading',
    isError: status === 'error',
    orders,
  }
}
