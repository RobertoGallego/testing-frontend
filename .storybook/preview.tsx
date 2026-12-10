import { ThemeProvider } from '@emotion/react'
import type { Preview } from '@storybook/react-vite'
import { configure } from 'storybook/test'

import { theme } from '../src/design-system/theme'

configure({ testIdAttribute: 'data-e2e' })

const preview: Preview = {
  decorators: [
    Story => (
      <ThemeProvider theme={theme}>
        <Story />
      </ThemeProvider>
    ),
  ],
}

export default preview
