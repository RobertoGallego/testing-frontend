import { ThemeProvider } from '@emotion/react'
import { mount } from 'cypress/react'
import type { ReactNode } from 'react'

import Quantity, { type QuantityProps } from './Quantity'
import { theme } from './theme'

const mountWithTheme = (component: ReactNode) =>
  mount(<ThemeProvider theme={theme}>{component}</ThemeProvider>)

describe('Quantity', () => {
  const props: QuantityProps = {
    value: 42.1337,
    unit: 'kg',
  }

  it('should display the value and its unit', () => {
    mountWithTheme(<Quantity {...props} />)

    cy.get('[data-e2e=quantity]').should('have.text', '42.1337')
    cy.get('[data-e2e=quantity-unit]').should('have.text', 'kg')
  })

  it('should round the value, given a number of decimals', () => {
    mountWithTheme(<Quantity {...props} decimals={2} />)

    cy.get('[data-e2e=quantity]').should('have.text', '42.13')
  })

  it('should display "-", given a null value', () => {
    mountWithTheme(<Quantity {...props} value={null} />)

    cy.get('[data-e2e=quantity]').should('have.text', '-')
  })

  it('should paint the value with the color of the variant, and keep the unit muted', () => {
    mountWithTheme(<Quantity {...props} variant="success" />)

    cy.get('[data-e2e=quantity]').should('have.css', 'color', theme.colors.success)
    cy.get('[data-e2e=quantity-unit]').should('have.css', 'color', theme.colors.muted)
  })
})
