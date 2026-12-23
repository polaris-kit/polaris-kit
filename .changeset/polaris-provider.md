---
'@polaris-kit/react': minor
---

Add `PolarisProvider`, which applies a theme, style and accent to the page: `<PolarisProvider theme="paperLight" look="brutal" accent="olive">`. It renders their CSS variables on `:root` in a `<style>` tag, so a server-rendered page, a Next.js Server Component included, paints with the theme from the first frame. It replaces calling `applyFoundationTokens`, `applyTheme`, `applyAccent` and `applyStyle` at startup, which stay available from `@polaris-kit/react/themes`.
