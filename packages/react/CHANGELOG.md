# @polaris-kit/react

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
