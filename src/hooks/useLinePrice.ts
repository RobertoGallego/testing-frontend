import { getPricePerUnitDisplay, roundPrice } from '@/business-logics/price'
import { useUnitsQuery } from '@/queries/units'
import type { Product, UnitId } from '@/types'

export const useLinePrice = (product: Product, unitId: UnitId, quantity: number) => {
  const { data: units = [] } = useUnitsQuery()

  const productPrice = product.prices.find(price => price.unitId === unitId)

  if (!productPrice) {
    return { total: 0, unitPriceLabel: '' }
  }

  const unitShortName = units.find(unit => unit.id === unitId)?.shortName ?? unitId

  return {
    total: roundPrice(productPrice.price * quantity),
    unitPriceLabel: getPricePerUnitDisplay(productPrice.price, product.currency, unitShortName),
  }
}
