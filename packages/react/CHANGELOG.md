# @polaris-kit/react

## 1.3.0

### Patch Changes

- 0959452: Fix components rendering without styles when installed from npm. The build dropped the CSS Modules class names, so no component got its classes. The class names in `styles.css` are now scoped to each component (`button_solid` instead of `solid`), so they no longer clash with the classes of your app.
- @polaris-kit/themes@1.3.0

## 1.2.0

### Minor Changes

- 41d2b36: Add dark mode. `PolarisProvider` takes `lightTheme` and `darkTheme` instead of `theme`, and `data-color-mode` on `<html>` picks one; the accent follows the mode. `ColorModeScript`, rendered in `<head>`, sets that attribute from the stored choice or the system before the page paints, and `useColorMode()` returns `{ mode, resolvedMode, setMode }` to switch between `light`, `dark` and `system`. Without JavaScript the page follows `prefers-color-scheme`.
- 3c6f842: Add `PolarisProvider`, which applies a theme, style and accent to the page: `<PolarisProvider theme="paperLight" look="brutal" accent="olive">`. It renders their CSS variables on `:root` in a `<style>` tag, so a server-rendered page, a Next.js Server Component included, paints with the theme from the first frame. It replaces calling `applyFoundationTokens`, `applyTheme`, `applyAccent` and `applyStyle` at startup, which stay available from `@polaris-kit/react/themes`.
- fced42c: `@polaris-kit/react` now depends on `@polaris-kit/themes` and re-exports it from `@polaris-kit/react/themes`, so installing `@polaris-kit/react` is enough. Apps using pnpm or Yarn PnP couldn't import `@polaris-kit/themes` without installing it themselves, which the installation guide didn't say.

### Patch Changes

- 2b9a55d: `PolarisProvider` throws for an unknown `theme`, `look` or `accent` name instead of ignoring it. `getThemeCss` and `PolarisProvider` now require `mode` in their types when an accent goes with a theme that has none, and `themes` is typed with each theme's `mode`.
- 282e12c: Update `@radix-ui/react-slot`, used by `asChild`, from 1.1.0 to 1.5.4.
- 82a6770: Point the package homepage and README links to the Storybook on GitHub Pages (https://polaris-kit.github.io/polaris-kit/), which replaces Chromatic.
- 2e4083a: Build with tsup 9. The published source maps now resolve: the `sourceMappingURL` of each bundle pointed to a missing `out.js.map`.
- Updated dependencies [2b9a55d]
- Updated dependencies [282e12c]
- Updated dependencies [82a6770]
- Updated dependencies [bdac327]
- Updated dependencies [3c6f842]
- Updated dependencies [3395663]
- Updated dependencies [2e4083a]
  - @polaris-kit/themes@1.2.0

## 1.1.0

### Minor Changes

- b3bdcfd: Add the pieces the portfolio needs and export every form control.
  - `@polaris-kit/react`: new `Card`, `Tag`, `Eyebrow`, `Link` and `Field` components. `Input`, `Textarea`, `Checkbox`, `Radio` and `Switch` are now exported from the package entry. `Field` wires a label, help text and error message to its control (`htmlFor`, `aria-describedby`, `aria-invalid`).
  - `@polaris-kit/themes`: style tokens `fontMono`, `fieldBorderWidth` and `eyebrowFont`/`eyebrowWeight`/`eyebrowTracking`/`eyebrowColor`. Brutal uses them for IBM Plex Mono tags, olive mono eyebrows and underline-only inputs, as on mateusneiva.com; block uses Geist Mono and Geist eyebrows.

- b3bdcfd: Add style and accent axes alongside light/dark themes, and paper themes.
  - `@polaris-kit/themes`: five built-in styles (`standard`, `soft`, `brutal`, `glass`, `block`) applied with `applyStyle` as `--style-*` CSS variables, `createStyle` to derive new ones, and four accents (`blue`, `green`, `ink`, `olive`) applied with `applyAccent`. A style also sets the type pairing and button density (`controlPadding*`): `brutal` (the portfolio look) uses serif (Lora) headings and lifts buttons on hover over a hatched trail, `block` uses Geist black uppercase.
  - `@polaris-kit/themes`: `paperLightTheme` and `paperDarkTheme`, the warm canvas, stone neutrals and olive primary of mateusneiva.com; use them with the brutal style.
  - `@polaris-kit/react`: Button, Input, Textarea, Checkbox, Radio, Switch, Heading and Text read the `--style-*` variables (the button now paints its fill and stroke in `::before`, so a style's hover trail can sit behind it), falling back to the previous look when no style is applied. The solid button's focus ring is no longer hidden by its hover shadow, a checked switch's thumb uses `color-primary-foreground` so it stays visible on light primaries, and font families now use the `--font-family-*` variables that `applyFoundationTokens` sets.

### Patch Changes

- b3bdcfd: Fix Button colors. The themes now define `successHover`, `successForeground`, `warningHover`, `warningForeground`, `dangerHover` and `dangerForeground`, so success, warning and danger buttons get their hover and text colors. `color="neutral"` now has styles (a foreground-colored button). Secondary outline and ghost buttons now use readable text and a visible border.
- b3bdcfd: A loading `Button` keeps its accessible name: its label is hidden with `opacity` only, no longer `visibility: hidden`, which removed it from the accessibility tree.

## 1.0.1

### Patch Changes

- b0fc87e: Link npm package pages to the live Chromatic Storybook documentation.
