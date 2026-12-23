---
'@polaris-kit/themes': minor
---

Add `themes`, the built-in themes keyed by name (`light`, `dark`, `paperLight`, `paperDark`), like `styles` and `accents`. Each built-in theme now has a `mode`, and `getThemeCss` takes the accent mode from it, so `mode` is only needed for a theme of your own without one.
