import { ThemeProvider } from '@emotion/react'
import {
  type RenderOptions,
  render as testingLibraryRender,
  renderHook as testingLibraryRenderHook,
} from '@testing-library/react'
import type { ReactElement, ReactNode } from 'react'

import { theme } from '@/design-system/theme'

const Providers = ({ children }: { children: ReactNode }) => (
  <ThemeProvider theme={theme}>{children}</ThemeProvider>
)

export const render = (ui: ReactElement, options?: Omit<RenderOptions, 'wrapper'>) =>
  testingLibraryRender(ui, { wrapper: Providers, ...options })

export const renderHook = <Result, Props>(hook: (initialProps: Props) => Result) =>
  testingLibraryRenderHook(hook, { wrapper: Providers })
