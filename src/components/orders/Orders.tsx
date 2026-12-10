import { useIsMobile } from '@/design-system/useIsMobile'

import { useOrders } from './useOrders'

const Orders = () => {
  const isMobile = useIsMobile()
  const { isLoading, isError, orders } = useOrders()

  if (isError) {
    return <p data-e2e="orders-error">The orders could not be loaded.</p>
  }

  if (isLoading) {
    return <p data-e2e="orders-loader">Loading orders…</p>
  }

  if (!orders.length) {
    return <p data-e2e="orders-empty">No orders yet.</p>
  }

  return (
    <section>
      <header>
        <span data-e2e="orders-count">{orders.length} orders</span>
        {!isMobile && (
          <button type="button" data-e2e="orders-export">
            Export
          </button>
        )}
      </header>
      <ul data-e2e="orders-list">
        {orders.map(order => (
          <li key={order.id}>
            {order.customerName} · {order.status} · {order.deliveryDate}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Orders
