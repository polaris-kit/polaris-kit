---
'@polaris-kit/tokens': patch
'@polaris-kit/themes': patch
'@polaris-kit/react': patch
---

Build with tsup 9. The published source maps now resolve: the `sourceMappingURL` of each bundle pointed to a missing `out.js.map`.
