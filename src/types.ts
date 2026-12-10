export type UnitId = 'kg' | 'piece' | 'crate'

export interface Currency {
  code: string
  symbol: string
}

export interface Unit {
  id: UnitId
  shortName: string
}

export interface ProductPrice {
  unitId: UnitId
  price: number
  kgPerUnit: number
  piecesPerCrate: number | null
}

export interface Product {
  id: number
  name: string
  stockInKg: number
  currency: Currency
  prices: ProductPrice[]
}

export interface CartItemPayload {
  productId: number
  unitId: UnitId
  quantity: number
}

export interface CartItem extends CartItemPayload {
  id: number
}

export type OrderStatus = 'draft' | 'confirmed' | 'delivered'

export interface Order {
  id: number
  customerName: string
  status: OrderStatus
  deliveryDate: string
  lines: CartItemPayload[]
}
