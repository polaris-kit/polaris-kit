---
'@polaris-kit/themes': minor
'@polaris-kit/react': minor
---

Add style and accent axes alongside light/dark themes, and paper themes.

- `@polaris-kit/themes`: five built-in styles (`standard`, `soft`, `brutal`, `glass`, `block`) applied with `applyStyle` as `--style-*` CSS variables, `createStyle` to derive new ones, and four accents (`blue`, `green`, `ink`, `olive`) applied with `applyAccent`. A style also sets the type pairing and button density (`controlPadding*`): `brutal` (the portfolio look) uses serif (Lora) headings and lifts buttons on hover over a hatched trail, `block` uses Geist black uppercase.
- `@polaris-kit/themes`: `paperLightTheme` and `paperDarkTheme`, the warm canvas, stone neutrals and olive primary of mateusneiva.com; use them with the brutal style.
- `@polaris-kit/react`: Button, Input, Textarea, Checkbox, Radio, Switch, Heading and Text read the `--style-*` variables (the button now paints its fill and stroke in `::before`, so a style's hover trail can sit behind it), falling back to the previous look when no style is applied. The solid button's focus ring is no longer hidden by its hover shadow, a checked switch's thumb uses `color-primary-foreground` so it stays visible on light primaries, and font families now use the `--font-family-*` variables that `applyFoundationTokens` sets.
