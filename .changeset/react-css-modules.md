---
'@polaris-kit/react': patch
---

Fix components rendering without styles when installed from npm. The build dropped the CSS Modules class names, so no component got its classes. The class names in `styles.css` are now scoped to each component (`button_solid` instead of `solid`), so they no longer clash with the classes of your app.
