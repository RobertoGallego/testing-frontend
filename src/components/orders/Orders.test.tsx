import { beforeEach, describe, expect, it, vi } from 'vitest'

import * as UseIsMobile from '@/design-system/useIsMobile'
import { MOCK_ORDERS, render, screen } from '@/testing'

import Orders from './Orders'
import * as UseOrders from './useOrders'

const DEFAULT_HOOK_RESULT: UseOrders.UseOrdersResult = {
  isLoading: false,
  isError: false,
  orders: [],
}

const mockUseOrders = (overrides: Partial<UseOrders.UseOrdersResult>) =>
  vi.spyOn(UseOrders, 'useOrders').mockReturnValue({ ...DEFAULT_HOOK_RESULT, ...overrides })

describe('<Orders />', () => {
  beforeEach(() => {
    vi.spyOn(UseIsMobile, 'useIsMobile').mockReturnValue(false)
    mockUseOrders({})
  })

  it('should display a loader, while the orders are loading', () => {
    mockUseOrders({ isLoading: true })

    render(<Orders />)

    expect(screen.getByTestId('orders-loader')).toBeInTheDocument()
  })

  it('should display an error message, when the API fails', () => {
    mockUseOrders({ isError: true })

    render(<Orders />)

    expect(screen.getByTestId('orders-error')).toBeInTheDocument()
  })

  it('should display an empty state, given no orders', () => {
    render(<Orders />)

    expect(screen.getByTestId('orders-empty')).toBeInTheDocument()
  })

  it('should display the orders and their count', () => {
    mockUseOrders({ orders: MOCK_ORDERS })

    render(<Orders />)

    expect(screen.getByTestId('orders-list').children).toHaveLength(MOCK_ORDERS.length)
    expect(screen.getByTestId('orders-count')).toHaveTextContent(`${MOCK_ORDERS.length} orders`)
  })

  it('should offer the export on desktop', () => {
    mockUseOrders({ orders: MOCK_ORDERS })

    render(<Orders />)

    expect(screen.getByTestId('orders-export')).toBeInTheDocument()
  })

  it('should not offer the export on mobile', () => {
    vi.spyOn(UseIsMobile, 'useIsMobile').mockReturnValue(true)
    mockUseOrders({ orders: MOCK_ORDERS })

    render(<Orders />)

    expect(screen.queryByTestId('orders-export')).not.toBeInTheDocument()
  })
})
