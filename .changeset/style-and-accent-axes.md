---
'@polaris-kit/themes': minor
'@polaris-kit/react': minor
---

Add style and accent axes alongside light/dark themes.

- `@polaris-kit/themes`: seven built-in styles (`standard`, `soft`, `brutal`, `glass`, `app`, `editorial`, `block`) applied with `applyStyle` as `--style-*` CSS variables, `createStyle` to derive new ones, and four accents (`blue`, `green`, `ink`, `olive`) applied with `applyAccent`. A style also sets the type pairing and button density (`controlPadding*`): `editorial` uses serif (Lora) headings, `block` Geist black uppercase.
- `@polaris-kit/react`: Button, Input, Textarea, Checkbox, Radio, Switch, Heading and Text read the `--style-*` variables, falling back to the previous look when no style is applied. The solid button's focus ring is no longer hidden by its hover shadow, a checked switch's thumb uses `color-primary-foreground` so it stays visible on light primaries, and font families now use the `--font-family-*` variables that `applyFoundationTokens` sets.
