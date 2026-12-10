import styled from '@emotion/styled'

export interface QuantityProps {
  value: number | null
  unit: string
  decimals?: number
  variant?: 'default' | 'success' | 'danger'
}

const Value = styled.span<Required<Pick<QuantityProps, 'variant'>>>(({ theme, variant }) => ({
  color: variant === 'default' ? theme.colors.text : theme.colors[variant],
  fontWeight: 600,
}))

const UnitLabel = styled.span(({ theme }) => ({
  color: theme.colors.muted,
  marginLeft: 4,
}))

const formatValue = (value: number | null, decimals?: number) => {
  if (value === null) {
    return '-'
  }

  return decimals === undefined ? String(value) : value.toFixed(decimals)
}

const Quantity = ({ value, unit, decimals, variant = 'default' }: QuantityProps) => (
  <span>
    <Value data-e2e="quantity" variant={variant}>
      {formatValue(value, decimals)}
    </Value>
    <UnitLabel data-e2e="quantity-unit">{unit}</UnitLabel>
  </span>
)

export default Quantity
