# @polaris-kit/themes

## 1.3.0

### Patch Changes

- Updated dependencies [88b42f9]
  - @polaris-kit/tokens@1.3.0

## 1.2.0

### Minor Changes

- bdac327: Add `getThemeCss`, which returns the variables of a theme, accent and style as CSS text, to render in a `<style>` tag on the server so the first frame already has the theme. Also export the `Theme` type, which `applyTheme` takes.
- 3c6f842: Add `themes`, the built-in themes keyed by name (`light`, `dark`, `paperLight`, `paperDark`), like `styles` and `accents`. Each built-in theme now has a `mode`, and `getThemeCss` takes the accent mode from it, so `mode` is only needed for a theme of your own without one.

### Patch Changes

- 2b9a55d: `PolarisProvider` throws for an unknown `theme`, `look` or `accent` name instead of ignoring it. `getThemeCss` and `PolarisProvider` now require `mode` in their types when an accent goes with a theme that has none, and `themes` is typed with each theme's `mode`.
- 282e12c: Update `@radix-ui/react-slot`, used by `asChild`, from 1.1.0 to 1.5.4.
- 82a6770: Point the package homepage and README links to the Storybook on GitHub Pages (https://polaris-kit.github.io/polaris-kit/), which replaces Chromatic.
- 3395663: Replace `any` in the theme types: extra keys on `Theme` are now `unknown` instead of `any`, and `createTheme` takes any `object`.
- 2e4083a: Build with tsup 9. The published source maps now resolve: the `sourceMappingURL` of each bundle pointed to a missing `out.js.map`.
- Updated dependencies [282e12c]
- Updated dependencies [82a6770]
- Updated dependencies [2e4083a]
  - @polaris-kit/tokens@1.2.0

## 1.1.0

### Minor Changes

- b3bdcfd: Fix Button colors. The themes now define `successHover`, `successForeground`, `warningHover`, `warningForeground`, `dangerHover` and `dangerForeground`, so success, warning and danger buttons get their hover and text colors. `color="neutral"` now has styles (a foreground-colored button). Secondary outline and ghost buttons now use readable text and a visible border.
- b3bdcfd: Add the pieces the portfolio needs and export every form control.
  - `@polaris-kit/react`: new `Card`, `Tag`, `Eyebrow`, `Link` and `Field` components. `Input`, `Textarea`, `Checkbox`, `Radio` and `Switch` are now exported from the package entry. `Field` wires a label, help text and error message to its control (`htmlFor`, `aria-describedby`, `aria-invalid`).
  - `@polaris-kit/themes`: style tokens `fontMono`, `fieldBorderWidth` and `eyebrowFont`/`eyebrowWeight`/`eyebrowTracking`/`eyebrowColor`. Brutal uses them for IBM Plex Mono tags, olive mono eyebrows and underline-only inputs, as on mateusneiva.com; block uses Geist Mono and Geist eyebrows.

- b3bdcfd: Add style and accent axes alongside light/dark themes, and paper themes.
  - `@polaris-kit/themes`: five built-in styles (`standard`, `soft`, `brutal`, `glass`, `block`) applied with `applyStyle` as `--style-*` CSS variables, `createStyle` to derive new ones, and four accents (`blue`, `green`, `ink`, `olive`) applied with `applyAccent`. A style also sets the type pairing and button density (`controlPadding*`): `brutal` (the portfolio look) uses serif (Lora) headings and lifts buttons on hover over a hatched trail, `block` uses Geist black uppercase.
  - `@polaris-kit/themes`: `paperLightTheme` and `paperDarkTheme`, the warm canvas, stone neutrals and olive primary of mateusneiva.com; use them with the brutal style.
  - `@polaris-kit/react`: Button, Input, Textarea, Checkbox, Radio, Switch, Heading and Text read the `--style-*` variables (the button now paints its fill and stroke in `::before`, so a style's hover trail can sit behind it), falling back to the previous look when no style is applied. The solid button's focus ring is no longer hidden by its hover shadow, a checked switch's thumb uses `color-primary-foreground` so it stays visible on light primaries, and font families now use the `--font-family-*` variables that `applyFoundationTokens` sets.

### Patch Changes

- @polaris-kit/tokens@1.1.0

## 1.0.1

### Patch Changes

- b0fc87e: Link npm package pages to the live Chromatic Storybook documentation.
- Updated dependencies [b0fc87e]
  - @polaris-kit/tokens@1.0.1
