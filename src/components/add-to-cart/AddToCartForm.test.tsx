import { beforeEach, describe, expect, it, vi } from 'vitest'

import * as CartItemsQueries from '@/queries/cartItems'
import { MOCK_CART_ITEM, MOCK_PRODUCT, render, screen, userEvent, waitFor } from '@/testing'
import type { CartItem, CartItemPayload } from '@/types'

import AddToCartForm, { SUBMIT_ERROR } from './AddToCartForm'
import { STOCK_EXCEEDED } from './useAddToCartForm'

const mutate = vi.fn<(payload: CartItemPayload) => Promise<CartItem>>()

const fillForm = async (unitId: string, quantity: string) => {
  const user = userEvent.setup()
  await user.selectOptions(screen.getByTestId('unit-select'), unitId)
  await user.clear(screen.getByTestId('quantity-input'))
  await user.type(screen.getByTestId('quantity-input'), quantity)
  await user.click(screen.getByTestId('add-to-cart-submit'))
}

describe('<AddToCartForm />', () => {
  beforeEach(() => {
    mutate.mockResolvedValue(MOCK_CART_ITEM)
    vi.spyOn(CartItemsQueries, 'usePostCartItem').mockReturnValue({
      mutate,
      status: 'idle',
      error: undefined,
    })
  })

  it('should show the line total and the unit price of the selected unit', async () => {
    render(<AddToCartForm product={MOCK_PRODUCT} onAdded={vi.fn()} />)

    await userEvent.setup().selectOptions(screen.getByTestId('unit-select'), 'crate')

    expect(screen.getByTestId('line-total')).toHaveTextContent('24.00 €')
    await waitFor(() => expect(screen.getByTestId('unit-price')).toHaveTextContent('24.00 €/crt'))
  })

  it('should send the cart item, given a valid form', async () => {
    const onAdded = vi.fn()
    render(<AddToCartForm product={MOCK_PRODUCT} onAdded={onAdded} />)

    await fillForm('crate', '2')

    await waitFor(() => expect(onAdded).toHaveBeenCalledWith(MOCK_CART_ITEM))
    expect(mutate).toHaveBeenCalledWith({ productId: MOCK_PRODUCT.id, unitId: 'crate', quantity: 2 })
  })

  it('should not send anything, given a quantity above the stock', async () => {
    render(<AddToCartForm product={MOCK_PRODUCT} onAdded={vi.fn()} />)

    await fillForm('crate', '4')

    expect(await screen.findByTestId('quantity-error')).toHaveTextContent(STOCK_EXCEEDED)
    expect(mutate).not.toHaveBeenCalled()
  })

  it('should display an error, when the API refuses the cart item', async () => {
    mutate.mockRejectedValue(new Error('Conflict'))
    const onAdded = vi.fn()
    render(<AddToCartForm product={MOCK_PRODUCT} onAdded={onAdded} />)

    await fillForm('kg', '3')

    expect(await screen.findByTestId('submit-error')).toHaveTextContent(SUBMIT_ERROR)
    expect(onAdded).not.toHaveBeenCalled()
  })
})
