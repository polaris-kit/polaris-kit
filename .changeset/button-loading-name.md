---
'@polaris-kit/react': patch
---

A loading `Button` keeps its accessible name: its label is hidden with `opacity` only, no longer `visibility: hidden`, which removed it from the accessibility tree.
