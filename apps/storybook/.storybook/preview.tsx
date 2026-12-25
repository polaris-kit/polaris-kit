import type { Preview } from '@storybook/react-vite'
import { ThemeDecorator } from './decorators/theme-decorator'
import { CustomDocsContainer } from './containers/docs-container'
import './theme/theme-overrides.css'

const preview: Preview = {
  decorators: [ThemeDecorator],
  globalTypes: {
    theme: {
      description: 'Global theme',
      defaultValue: 'light',
      toolbar: {
        title: 'Theme',
        items: [
          { value: 'light', title: '🌞 Light' },
          { value: 'dark', title: '🌑 Dark' },
          { value: 'paper-light', title: '📜 Paper light' },
          { value: 'paper-dark', title: '📜 Paper dark' }
        ]
      }
    },
    style: {
      description: 'Visual style (shape, depth, stroke, display type)',
      defaultValue: 'standard',
      toolbar: {
        title: 'Style',
        icon: 'component',
        items: [
          { value: 'standard', title: 'Standard' },
          { value: 'soft', title: 'Soft' },
          { value: 'brutal', title: 'Brutal' },
          { value: 'glass', title: 'Glass' },
          { value: 'block', title: 'Block' }
        ],
        dynamicTitle: true
      }
    },
    accent: {
      description: 'Accent (primary color family)',
      defaultValue: 'blue',
      toolbar: {
        title: 'Accent',
        icon: 'paintbrush',
        items: [
          { value: 'blue', title: 'Blue' },
          { value: 'green', title: 'Green' },
          { value: 'ink', title: 'Ink' },
          { value: 'olive', title: 'Olive' }
        ],
        dynamicTitle: true
      }
    }
  },
  initialGlobals: {
    theme: 'dark',
    style: 'standard',
    accent: 'blue'
  },
  parameters: {
    options: {
      storySort: {
        order: [
          'Overview',
          ['Installation', 'Contributing', 'Brand'],
          'Foundations',
          ['Styles'],
          'Components'
        ]
      }
    },

    docs: {
      container: CustomDocsContainer
    },

    backgrounds: {
      default: 'theme',

      values: [
        {
          name: 'theme',
          value: 'var(--color-background)'
        }
      ]
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  }
}

export default preview
