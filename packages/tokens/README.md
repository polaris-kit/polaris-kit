<img src="https://raw.githubusercontent.com/polaris-kit/polaris-kit/main/.github/assets/mark.svg" alt="" width="64" height="64" />

# @polaris-kit/tokens

Design tokens for **Polaris** — the primitive values (colors, spacing, radius, typography, shadows, motion and more) that power the design system.

[![npm version](https://img.shields.io/npm/v/@polaris-kit/tokens.svg)](https://www.npmjs.com/package/@polaris-kit/tokens)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![Storybook](https://img.shields.io/badge/storybook-docs-ff4785.svg)](https://polaris-kit.github.io/polaris-kit/)

📚 **[Live documentation (Storybook)](https://polaris-kit.github.io/polaris-kit/)**

## Installation

```bash
npm install @polaris-kit/tokens
# or
pnpm add @polaris-kit/tokens
```

## Usage

```ts
import { colors, spacing, radius, typography } from '@polaris-kit/tokens'

console.log(colors, spacing, radius, typography)
```

Tokens are primitives and contain no business logic. Use [`@polaris-kit/themes`](https://www.npmjs.com/package/@polaris-kit/themes) to map them to CSS variables at runtime.

## Documentation

Explore the design tokens in the [Storybook Foundations](https://polaris-kit.github.io/polaris-kit/).

## License

[MIT](./LICENSE) © Mateus Neiva
