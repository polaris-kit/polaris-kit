---
'@polaris-kit/react': minor
---

`@polaris-kit/react` now depends on `@polaris-kit/themes` and re-exports it from `@polaris-kit/react/themes`, so installing `@polaris-kit/react` is enough. Apps using pnpm or Yarn PnP couldn't import `@polaris-kit/themes` without installing it themselves, which the installation guide didn't say.
