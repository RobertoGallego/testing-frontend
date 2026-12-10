import type { Currency } from '@/types'

export const roundPrice = (price: number) => Number(`${Math.round(Number(`${price}e2`))}e-2`)

export const displayCurrencyUnit = (currency?: Currency) => {
  if (!currency) {
    return ''
  }

  return currency.symbol || currency.code
}

export const getPriceDisplay = ({ price, currency }: { price: number; currency?: Currency }) => {
  const formattedPrice = roundPrice(price).toFixed(2)
  const currencyUnit = displayCurrencyUnit(currency)

  return currencyUnit ? `${formattedPrice} ${currencyUnit}` : formattedPrice
}

export const getPricePerUnitDisplay = (price: number, currency: Currency, unitShortName: string) =>
  `${getPriceDisplay({ price, currency })}/${unitShortName}`
