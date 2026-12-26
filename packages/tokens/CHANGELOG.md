# @polaris-kit/tokens

## 1.3.0

### Minor Changes

- 88b42f9: Export `foundation`, the tokens as numbers and lists for platforms that don't read CSS, and `toRem`, `toFontFamily` and `toBoxShadow`, which write such values as CSS. The existing exports keep the same values, now typed as `string` instead of literals.

## 1.2.0

### Patch Changes

- 282e12c: Update `@radix-ui/react-slot`, used by `asChild`, from 1.1.0 to 1.5.4.
- 82a6770: Point the package homepage and README links to the Storybook on GitHub Pages (https://polaris-kit.github.io/polaris-kit/), which replaces Chromatic.
- 2e4083a: Build with tsup 9. The published source maps now resolve: the `sourceMappingURL` of each bundle pointed to a missing `out.js.map`.

## 1.1.0

## 1.0.1

### Patch Changes

- b0fc87e: Link npm package pages to the live Chromatic Storybook documentation.
