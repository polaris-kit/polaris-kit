<img src="https://raw.githubusercontent.com/polaris-kit/polaris-kit/main/.github/assets/mark.svg" alt="" width="64" height="64" />

# @polaris-kit/react

Modern, composable and accessible React component library for **Polaris**.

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

Import the stylesheet once and wrap your app in `PolarisProvider`:

```tsx
import { Button, PolarisProvider } from '@polaris-kit/react'
import '@polaris-kit/react/styles.css'

export function App() {
  return (
    <PolarisProvider theme="paperLight" look="brutal" accent="olive">
      <Button>Click me</Button>
    </PolarisProvider>
  )
}
```

`PolarisProvider` renders the theme, style and accent as CSS variables on `:root` in a `<style>` tag, so it works in server rendering (a Next.js Server Component included) without a first frame in the default look. `look` picks the style. It takes built-in names, a theme object of your own (`{ mode, colors }`) or a style made with `createStyle`; the accent follows the theme's mode, and an unknown name throws. Use one provider, at the root of the app.

### Dark mode

Pass `lightTheme` and `darkTheme` instead of `theme`, and render `ColorModeScript` in `<head>` so the page doesn't flash in the wrong mode:

```tsx
<html lang="en" suppressHydrationWarning>
  <head>
    <ColorModeScript />
  </head>
  <body>
    <PolarisProvider lightTheme="paperLight" darkTheme="paperDark" look="brutal" accent="olive">
      {children}
    </PolarisProvider>
  </body>
</html>
```

`useColorMode()` returns `{ mode, resolvedMode, setMode }` for a theme toggle in a client component. `mode` can be `light`, `dark` or `system`, and the choice is kept in `localStorage`.

## Components

- Actions: `Button`, `Link`
- Text: `Heading`, `Text`, `Eyebrow`
- Surfaces and labels: `Card`, `Tag`
- Forms: `Field`, `Input`, `Textarea`, `Checkbox`, `Radio`, `Switch`
- Feedback and media: `Spinner`, `Icon`

## Themes

The theme engine from `@polaris-kit/themes` comes with this package, for what the provider doesn't cover, such as a section in another style. Import it from `@polaris-kit/react/themes`:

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

// Only this section turns brutal.
applyStyle(styles.brutal, document.querySelector('#hero')!)
```

Every component reads the active style (`--style-*`), so the same markup turns into another look without changes.

## Documentation

Browse components, foundations and usage guides in the [Storybook](https://polaris-kit.github.io/polaris-kit/).

## License

[MIT](./LICENSE) © Mateus Neiva
