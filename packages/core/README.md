<img src="https://raw.githubusercontent.com/polaris-kit/polaris-kit/main/.github/assets/mark.svg" alt="" width="64" height="64" />

# @polaris-kit/core

The core of **Polaris**: design tokens, themes, styles and accents. Everything here is independent of a UI framework, and `@polaris-kit/react` is built on it.

[![npm version](https://img.shields.io/npm/v/@polaris-kit/core.svg)](https://www.npmjs.com/package/@polaris-kit/core)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![Storybook](https://img.shields.io/badge/storybook-docs-ff4785.svg)](https://polaris-kit.github.io/polaris-kit/)

📚 **[Live documentation (Storybook)](https://polaris-kit.github.io/polaris-kit/)**

## Installation

```bash
npm install @polaris-kit/core
# or
pnpm add @polaris-kit/core
```

## Themes

```ts
import { applyTheme, lightTheme, darkTheme, createTheme } from '@polaris-kit/core'

applyTheme(lightTheme)
```

## Styles and accents

Polaris has three independent axes. Any combination works:

| Axis   | Values                                             | Applied with  | Changes                                                           |
| ------ | -------------------------------------------------- | ------------- | ----------------------------------------------------------------- |
| Theme  | `light` · `dark` · `paperLight` · `paperDark`      | `applyTheme`  | `--color-*`                                                       |
| Style  | `standard` · `soft` · `brutal` · `glass` · `block` | `applyStyle`  | `--style-*`: radius, stroke, shadow, press, density, display type |
| Accent | `blue` · `green` · `ink` · `olive`                 | `applyAccent` | `--color-primary*`                                                |

```ts
import {
  accents,
  applyAccent,
  applyFoundationTokens,
  applyStyle,
  applyTheme,
  darkTheme,
  styles
} from '@polaris-kit/core'

applyFoundationTokens()
applyTheme(darkTheme)
applyAccent(accents.green, 'dark') // after applyTheme: it overrides the theme's primary
applyStyle(styles.brutal)
```

- Components read only `--style-*` variables, never a style name, so a new style needs no component changes.
- `applyStyle(style, element)` works on any element: a subtree can use another style than the page. Apply theme and style to the same element, since `--style-*` values resolve against that element's colors.
- A style can lift buttons on hover: `brutal` moves them 4px up-left and leaves a hatched trail in the primary color behind (`hoverLift`, `hoverTrail`, `hoverTrailOffset`); pressing drops them back.
- `applyStyle` and `applyAccent` also set `data-style` / `data-accent` on the element, for your own CSS.
- A style also picks the type: `brutal` pairs Lora (serif) headings with Space Grotesk, `block` uses Geist black uppercase. Load those fonts in your app; each falls back to the `--font-family-*` stacks.

| Project                     | Style                                            | Accent  |
| --------------------------- | ------------------------------------------------ | ------- |
| Products                    | `standard`                                       | `blue`  |
| Portfolio (mateusneiva.com) | `brutal` on `paperLightTheme` / `paperDarkTheme` | `olive` |
| Softness                    | `block`                                          | `ink`   |
| Licht launcher              | `standard`                                       | `green` |

Create your own style from the standard one:

```ts
import { applyStyle, createStyle } from '@polaris-kit/core'

const pixel = createStyle('pixel', {
  radiusControl: '0px',
  radiusSurface: '0px',
  strokeWidth: '2px'
})

applyStyle(pixel)
```

## Server rendering

The `apply*` functions write to the DOM, so they run in the browser and the first frame of a server-rendered page has no theme. `getThemeCss` returns the same variables as CSS text, to render in a `<style>` tag on the server:

```tsx
// app/layout.tsx (Next.js App Router)
import { accents, getThemeCss, paperLightTheme, styles } from '@polaris-kit/core'

const themeCss = getThemeCss({
  theme: paperLightTheme,
  accent: accents.olive,
  style: styles.brutal
})

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-style="brutal" data-accent="olive">
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
```

- It includes the foundation tokens unless `foundation: false`, and writes one rule for `selector` (`:root` by default).
- An `accent` takes the `mode` of the theme. Pass `mode` for a theme of your own that has none.
- It doesn't set `data-style` or `data-accent`; add them yourself if your CSS reads them.
- It throws on a value or selector with `;`, `{`, `}` or `<`, which could end the rule or the `<style>` tag.

## Tokens

```ts
import { colors, spacing, radius, typography } from '@polaris-kit/core'

console.log(colors, spacing, radius, typography)
```

Tokens are primitives and contain no business logic. The theme engine maps them to CSS variables.

### Without CSS

Lengths, shadows, durations and the other values above are CSS strings. `foundation` has the same tokens as numbers and lists, for platforms that don't read CSS:

```ts
import { foundation, spacing } from '@polaris-kit/core'

spacing[4] // '1rem'
foundation.spacing[4] // 16, in pixels
foundation.shadow.xs // [{ y: 1, blur: 2, color: '#000000', alpha: 0.05 }]
```

`toRem`, `toFontFamily` and `toBoxShadow` write values of your own as CSS in the same way.

## Exports

`@polaris-kit/core/tokens` and `@polaris-kit/core/themes` have only the tokens or only the themes. `@polaris-kit/core/specs` is internal: it describes the components for the other Polaris packages and may change in any release.

- `colors`, `spacing`, `radius`, `typography`, `shadow`, `motion` and the other tokens, and `foundation`, the same tokens without CSS
- `themes`, `lightTheme`, `darkTheme` — built-in themes, each with its `mode`
- `paperLightTheme`, `paperDarkTheme` — the warm off-white (and near-black) canvas of mateusneiva.com, with olive as primary
- `styles`, `standardStyle`, `softStyle`, `brutalStyle`, `glassStyle`, `blockStyle` — built-in styles
- `accents`, `blueAccent`, `greenAccent`, `inkAccent`, `oliveAccent` — built-in accents
- `createTheme`, `applyTheme`, `applyFoundationTokens`, `getThemeCss` — theme engine utilities
- `createStyle`, `applyStyle`, `applyAccent` — style and accent utilities
- `Theme`, `ThemeMode`, `ThemeName`, `ThemeCssOptions`, `Style`, `StyleName`, `StyleTokens`, `Accent`, `AccentName`, `AccentColors` — types

## Documentation

See theming and foundations in the [Storybook](https://polaris-kit.github.io/polaris-kit/).

## License

[MIT](./LICENSE) © Mateus Neiva
