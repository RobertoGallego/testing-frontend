import type { Meta, StoryObj } from '@storybook/react-vite'
import { expect } from 'storybook/test'

import Quantity from './Quantity'
import { theme } from './theme'

const meta = {
  component: Quantity,
  args: { value: 42.1337, unit: 'kg' },
} satisfies Meta<typeof Quantity>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('quantity')).toHaveTextContent('42.1337')
    await expect(canvas.getByTestId('quantity-unit')).toHaveTextContent('kg')
  },
}

export const Rounded: Story = {
  args: { decimals: 2 },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('quantity')).toHaveTextContent('42.13')
  },
}

export const WithoutValue: Story = {
  args: { value: null },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('quantity')).toHaveTextContent('-')
  },
}

export const Success: Story = {
  args: { variant: 'success' },
  play: async ({ canvas }) => {
    await expect(canvas.getByTestId('quantity')).toHaveStyle({ color: theme.colors.success })
    await expect(canvas.getByTestId('quantity-unit')).toHaveStyle({ color: theme.colors.muted })
  },
}
