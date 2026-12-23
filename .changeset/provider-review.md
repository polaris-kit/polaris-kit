---
'@polaris-kit/themes': patch
'@polaris-kit/react': patch
---

`PolarisProvider` throws for an unknown `theme`, `look` or `accent` name instead of ignoring it. `getThemeCss` and `PolarisProvider` now require `mode` in their types when an accent goes with a theme that has none, and `themes` is typed with each theme's `mode`.
