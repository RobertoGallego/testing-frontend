import { getPriceDisplay } from '@/business-logics/price'
import { useLinePrice } from '@/hooks/useLinePrice'
import { usePostCartItem } from '@/queries/cartItems'
import type { CartItem, Product } from '@/types'

import { useAddToCartForm } from './useAddToCartForm'

export const SUBMIT_ERROR = 'The product could not be added to the cart'

export interface AddToCartFormProps {
  product: Product
  onAdded: (cartItem: CartItem) => void
}

const AddToCartForm = ({ product, onAdded }: AddToCartFormProps) => {
  const {
    register,
    handleSubmit,
    watch,
    setError,
    formState: { errors, isSubmitting },
  } = useAddToCartForm(product)
  const { mutate } = usePostCartItem()
  const { total, unitPriceLabel } = useLinePrice(product, watch('unitId'), watch('quantity') || 0)

  const onSubmit = handleSubmit(async values => {
    try {
      onAdded(await mutate({ productId: product.id, ...values }))
    } catch {
      setError('root', { message: SUBMIT_ERROR })
    }
  })

  return (
    <form onSubmit={onSubmit} data-e2e="add-to-cart-form">
      <label>
        Unit
        <select {...register('unitId')} data-e2e="unit-select">
          {product.prices.map(price => (
            <option key={price.unitId} value={price.unitId}>
              {price.unitId}
            </option>
          ))}
        </select>
      </label>
      <span data-e2e="unit-price">{unitPriceLabel}</span>

      <label>
        Quantity
        <input
          type="number"
          step="any"
          {...register('quantity', { valueAsNumber: true })}
          data-e2e="quantity-input"
        />
      </label>
      {errors.quantity && <p data-e2e="quantity-error">{errors.quantity.message}</p>}

      <p data-e2e="line-total">{getPriceDisplay({ price: total, currency: product.currency })}</p>
      {errors.root && <p data-e2e="submit-error">{errors.root.message}</p>}

      <button type="submit" disabled={isSubmitting} data-e2e="add-to-cart-submit">
        Add to cart
      </button>
    </form>
  )
}

export default AddToCartForm
