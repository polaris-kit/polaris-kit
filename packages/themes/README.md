# @polaris-kit/themes

Theme engine and ready-to-use light/dark themes for **Polaris UI**. Maps [`@polaris-kit/tokens`](https://www.npmjs.com/package/@polaris-kit/tokens) to CSS variables at runtime.

[![npm version](https://img.shields.io/npm/v/@polaris-kit/themes.svg)](https://www.npmjs.com/package/@polaris-kit/themes)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![Storybook](https://img.shields.io/badge/storybook-docs-ff4785.svg)](https://main--6a6a03885409ae6257b04aac.chromatic.com)

📚 **[Live documentation (Storybook)](https://main--6a6a03885409ae6257b04aac.chromatic.com)**

## Installation

```bash
npm install @polaris-kit/themes
# or
pnpm add @polaris-kit/themes
```

## Usage

```ts
import { applyTheme, lightTheme, darkTheme, createTheme } from '@polaris-kit/themes'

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
} from '@polaris-kit/themes'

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
import { applyStyle, createStyle } from '@polaris-kit/themes'

const pixel = createStyle('pixel', {
  radiusControl: '0px',
  radiusSurface: '0px',
  strokeWidth: '2px'
})

applyStyle(pixel)
```

## Exports

- `lightTheme`, `darkTheme` — built-in themes
- `paperLightTheme`, `paperDarkTheme` — the warm off-white (and near-black) canvas of mateusneiva.com, with olive as primary
- `styles`, `standardStyle`, `softStyle`, `brutalStyle`, `glassStyle`, `blockStyle` — built-in styles
- `accents`, `blueAccent`, `greenAccent`, `inkAccent`, `oliveAccent` — built-in accents
- `createTheme`, `applyTheme`, `applyFoundationTokens` — theme engine utilities
- `createStyle`, `applyStyle`, `applyAccent` — style and accent utilities
- `ThemeMode`, `Style`, `StyleName`, `StyleTokens`, `Accent`, `AccentName`, `AccentColors` — types

## Documentation

See theming and foundations in the [Storybook](https://main--6a6a03885409ae6257b04aac.chromatic.com).

## License

[MIT](./LICENSE) © Mateus Neiva
