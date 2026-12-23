# @polaris-kit/react

Modern, composable and accessible React component library for **Polaris UI**.

[![npm version](https://img.shields.io/npm/v/@polaris-kit/react.svg)](https://www.npmjs.com/package/@polaris-kit/react)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![Storybook](https://img.shields.io/badge/storybook-docs-ff4785.svg)](https://polaris-kit.github.io/polaris-kit/)

📚 **[Live documentation (Storybook)](https://polaris-kit.github.io/polaris-kit/)**

## Installation

```bash
npm install @polaris-kit/react
# or
pnpm add @polaris-kit/react
```

`react` and `react-dom` (>= 18) are required as peer dependencies.

## Usage

Import the components and the stylesheet once at the root of your app:

```tsx
import { Button } from '@polaris-kit/react'
import '@polaris-kit/react/styles.css'

export function App() {
  return <Button>Click me</Button>
}
```

## Components

- Actions: `Button`, `Link`
- Text: `Heading`, `Text`, `Eyebrow`
- Surfaces and labels: `Card`, `Tag`
- Forms: `Field`, `Input`, `Textarea`, `Checkbox`, `Radio`, `Switch`
- Feedback and media: `Spinner`, `Icon`

## Themes

The theme engine from `@polaris-kit/themes` comes with this package. Import it from `@polaris-kit/react/themes`:

```ts
import {
  accents,
  applyAccent,
  applyFoundationTokens,
  applyStyle,
  applyTheme,
  paperLightTheme,
  styles
} from '@polaris-kit/react/themes'

applyFoundationTokens()
applyTheme(paperLightTheme)
applyAccent(accents.olive, 'light')
applyStyle(styles.brutal)
```

Every component reads the active style (`--style-*`), so the same markup turns into the portfolio look with the calls above.

## Documentation

Browse components, foundations and usage guides in the [Storybook](https://polaris-kit.github.io/polaris-kit/).

## License

[MIT](./LICENSE) © Mateus Neiva
