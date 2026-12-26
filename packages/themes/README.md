<img src="https://raw.githubusercontent.com/polaris-kit/polaris-kit/main/.github/assets/mark.svg" alt="" width="64" height="64" />

# @polaris-kit/themes

Theme engine and ready-to-use light/dark themes for **Polaris**. Maps [`@polaris-kit/tokens`](https://www.npmjs.com/package/@polaris-kit/tokens) to CSS variables at runtime.

[![npm version](https://img.shields.io/npm/v/@polaris-kit/themes.svg)](https://www.npmjs.com/package/@polaris-kit/themes)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![Storybook](https://img.shields.io/badge/storybook-docs-ff4785.svg)](https://polaris-kit.github.io/polaris-kit/)

📚 **[Live documentation (Storybook)](https://polaris-kit.github.io/polaris-kit/)**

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

## Server rendering

The `apply*` functions write to the DOM, so they run in the browser and the first frame of a server-rendered page has no theme. `getThemeCss` returns the same variables as CSS text, to render in a `<style>` tag on the server:

```tsx
// app/layout.tsx (Next.js App Router)
import { accents, getThemeCss, paperLightTheme, styles } from '@polaris-kit/themes'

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

## Outside the browser

`resolveTheme` returns the final values of a theme, accent and style, for renderers that don't read CSS, such as native toolkits:

```ts
import { accents, paperLightTheme, resolveTheme, styles } from '@polaris-kit/themes'

const { colors, style } = resolveTheme({
  theme: paperLightTheme,
  accent: accents.olive,
  style: styles.brutal
})

colors.primary // '#415B16FF'
style.controlHeightMd // 48
style.fieldBorderWidth // { top: 0, right: 0, bottom: 1, left: 0 }
```

- Colors are `#RRGGBBAA`, lengths are pixels (`1rem` is 16), tracking is a multiple of the font size and shadows are lists of layers.
- It reads the kinds of values the built-in styles use. For anything else in a style of your own, such as an image as a surface, it throws and names the token.

## Exports

- `themes`, `lightTheme`, `darkTheme` — built-in themes, each with its `mode`
- `paperLightTheme`, `paperDarkTheme` — the warm off-white (and near-black) canvas of mateusneiva.com, with olive as primary
- `styles`, `standardStyle`, `softStyle`, `brutalStyle`, `glassStyle`, `blockStyle` — built-in styles
- `accents`, `blueAccent`, `greenAccent`, `inkAccent`, `oliveAccent` — built-in accents
- `createTheme`, `applyTheme`, `applyFoundationTokens`, `getThemeCss`, `resolveTheme` — theme engine utilities
- `createStyle`, `applyStyle`, `applyAccent` — style and accent utilities
- `Theme`, `ThemeMode`, `ThemeName`, `ThemeCssOptions`, `ResolveThemeOptions`, `ResolvedTheme`, `ResolvedStyle`, `ResolvedShadow`, `ResolvedTransform`, `ResolvedSides`, `ResolvedHatch`, `Style`, `StyleName`, `StyleTokens`, `Accent`, `AccentName`, `AccentColors` — types

## Documentation

See theming and foundations in the [Storybook](https://polaris-kit.github.io/polaris-kit/).

## License

[MIT](./LICENSE) © Mateus Neiva
