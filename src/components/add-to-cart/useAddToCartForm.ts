import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'

import { getAvailableQuantity } from '@/business-logics/quantity'
import type { Product, UnitId } from '@/types'

export const QUANTITY_REQUIRED = 'Enter a quantity'
export const QUANTITY_POSITIVE = 'The quantity must be greater than 0'
export const STOCK_EXCEEDED = 'Not enough stock for this quantity'

export interface AddToCartValues {
  unitId: UnitId
  quantity: number
}

const buildSchema = (product: Product) =>
  yup.object({
    unitId: yup
      .mixed<UnitId>()
      .oneOf(product.prices.map(price => price.unitId))
      .required(),
    quantity: yup
      .number()
      .typeError(QUANTITY_REQUIRED)
      .required(QUANTITY_REQUIRED)
      .positive(QUANTITY_POSITIVE)
      .test('stock', STOCK_EXCEEDED, (quantity, context) => {
        const selectedPrice = product.prices.find(price => price.unitId === context.parent.unitId)
        return !selectedPrice || quantity <= getAvailableQuantity(product.stockInKg, selectedPrice)
      }),
  })

export const useAddToCartForm = (product: Product) =>
  useForm<AddToCartValues>({
    resolver: yupResolver(buildSchema(product)),
    defaultValues: { unitId: product.prices[0]?.unitId, quantity: 1 },
  })
