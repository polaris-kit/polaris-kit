---
'@polaris-kit/themes': minor
---

Add `getThemeCss`, which returns the variables of a theme, accent and style as CSS text, to render in a `<style>` tag on the server so the first frame already has the theme. Also export the `Theme` type, which `applyTheme` takes.
