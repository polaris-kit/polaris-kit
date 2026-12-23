---
'@polaris-kit/react': minor
---

Add dark mode. `PolarisProvider` takes `lightTheme` and `darkTheme` instead of `theme`, and `data-color-mode` on `<html>` picks one; the accent follows the mode. `ColorModeScript`, rendered in `<head>`, sets that attribute from the stored choice or the system before the page paints, and `useColorMode()` returns `{ mode, resolvedMode, setMode }` to switch between `light`, `dark` and `system`. Without JavaScript the page follows `prefers-color-scheme`.
