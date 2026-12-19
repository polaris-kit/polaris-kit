---
'@polaris-kit/react': minor
'@polaris-kit/themes': minor
---

Add the pieces the portfolio needs and export every form control.

- `@polaris-kit/react`: new `Card`, `Tag`, `Eyebrow`, `Link` and `Field` components. `Input`, `Textarea`, `Checkbox`, `Radio` and `Switch` are now exported from the package entry. `Field` wires a label, help text and error message to its control (`htmlFor`, `aria-describedby`, `aria-invalid`).
- `@polaris-kit/themes`: style tokens `fontMono`, `fieldBorderWidth` and `eyebrowFont`/`eyebrowWeight`/`eyebrowTracking`/`eyebrowColor`. Brutal uses them for IBM Plex Mono tags, olive mono eyebrows and underline-only inputs, as on mateusneiva.com; block uses Geist Mono and Geist eyebrows.
