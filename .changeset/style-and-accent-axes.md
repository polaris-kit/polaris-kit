---
'@polaris-kit/themes': minor
'@polaris-kit/react': minor
---

Add style and accent axes alongside light/dark themes.

- `@polaris-kit/themes`: five built-in styles (`standard`, `soft`, `brutal`, `glass`, `app`) applied with `applyStyle` as `--style-*` CSS variables, `createStyle` to derive new ones, and three accents (`blue`, `green`, `ink`) applied with `applyAccent`.
- `@polaris-kit/react`: Button, Input, Textarea, Checkbox, Radio, Switch, Heading and Text read the `--style-*` variables, falling back to the previous look when no style is applied. The solid button's focus ring is no longer hidden by its hover shadow, and font families now use the `--font-family-*` variables that `applyFoundationTokens` sets.
