---
'@polaris-kit/core': minor
'@polaris-kit/react': minor
'@polaris-kit/themes': minor
'@polaris-kit/tokens': minor
---

Add `@polaris-kit/core`, which brings the tokens, themes, styles and accents together in one package. `@polaris-kit/tokens` and `@polaris-kit/themes` keep the same exports, now read from the core, until 2.0.

`@polaris-kit/react` depends on `@polaris-kit/core` instead of `@polaris-kit/themes`. If your app imports `@polaris-kit/themes` without listing it as a dependency, import from `@polaris-kit/react/themes` instead.
