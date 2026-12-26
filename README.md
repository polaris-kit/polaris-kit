<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/banner-dark.png" />
  <img alt="polaris: React components in five visual styles, with the same API in every one" src=".github/assets/banner-light.png" />
</picture>

[![npm version](https://img.shields.io/npm/v/@polaris-kit/react.svg)](https://www.npmjs.com/package/@polaris-kit/react)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue.svg)](https://www.typescriptlang.org/)
[![Monorepo](https://img.shields.io/badge/monorepo-turborepo-black.svg)](https://turbo.build/repo)
[![Storybook](https://img.shields.io/badge/storybook-docs-ff4785.svg)](https://polaris-kit.github.io/polaris-kit/)

---

A modern, composable and accessible React component library built for scalability, performance and developer experience.

> Built with a monorepo architecture using Turborepo, pnpm and Changesets.
>
> 📚 [Live documentation (Storybook)](https://polaris-kit.github.io/polaris-kit/)

---

## 📥 Installation

```bash
npm install @polaris-kit/react
```

`react` and `react-dom` 18 or newer are peer dependencies. The themes and tokens come with the package.

---

## 💡 Usage

Import the stylesheet once and wrap the app in `PolarisProvider`:

```tsx
import { Button, Card, Heading, PolarisProvider, Text } from '@polaris-kit/react'
import '@polaris-kit/react/styles.css'

export function App() {
  return (
    <PolarisProvider theme="paperLight" look="brutal" accent="olive">
      <Card>
        <Heading>Hello, Polaris</Heading>
        <Text>Change the look and the same markup turns into another design.</Text>
        <Button>Get started</Button>
      </Card>
    </PolarisProvider>
  )
}
```

The look is set on three independent axes:

| Prop     | What it changes                   | Values                                                   |
| -------- | --------------------------------- | -------------------------------------------------------- |
| `theme`  | Colors                            | `light` (default), `dark`, `paperLight`, `paperDark`     |
| `look`   | Style: borders, shadows, shape... | `standard` (default), `soft`, `brutal`, `glass`, `block` |
| `accent` | Primary color                     | `blue`, `green`, `ink`, `olive`                          |

For dark mode, pass `lightTheme` and `darkTheme` instead of `theme`. The [installation guide](https://polaris-kit.github.io/polaris-kit/?path=/docs/overview-installation--docs) covers it, along with the setup for Vite and Next.js.

---

## ✨ Features

- ⚡ Monorepo powered by **Turborepo**
- 📦 Modular packages (`react`, `tokens`, `themes`)
- 🎨 Design system ready
- 🧪 Testing with **Vitest**
- 🧹 Linting with **Oxlint**
- 🎯 Formatting with **Oxfmt**
- 🪝 Git hooks with **Husky**
- 🧾 Conventional commits with **Commitlint**
- 🚀 Automated releases with **Changesets**
- 🤖 CI with GitHub Actions

---

## 🏗️ Architecture

```
polaris-kit/
├── apps/
│   └── storybook/
├── packages/
│   ├── react/
│   ├── tokens/
│   └── themes/
├── turbo.json
└── pnpm-workspace.yaml
```

---

## 🛠️ Development

```
pnpm install
pnpm dev
```

Storybook (local docs):

```
pnpm --filter polaris-storybook dev
```

Documentation is published automatically to **GitHub Pages** on every push to `main`:

**→ [https://polaris-kit.github.io/polaris-kit/](https://polaris-kit.github.io/polaris-kit/)**

---

## 📦 Packages

- `@polaris-kit/react` → React components
- `@polaris-kit/core` → Design tokens, themes, styles and accents
- `@polaris-kit/tokens` and `@polaris-kit/themes` → Parts of the core, kept for compatibility until 2.0

---

## 🔁 Versioning

Uses Changesets for automated versioning and releases.

```
pnpm changeset
pnpm changeset version
pnpm changeset publish
```

---

## ⚙️ CI / Automation

Every push to main:

- Lint
- Typecheck
- Build packages
- Publish Storybook (GitHub Pages)
- Release (Changesets)

---

## 🧪 Scripts

- `pnpm dev` → start dev environment
- `pnpm build` → build all packages / apps
- `pnpm build:packages` → build publishable packages only
- `pnpm build:storybook` → build static Storybook
- `pnpm lint` → run oxlint
- `pnpm format` → run oxfmt
- `pnpm test` → run the Vitest suites of the packages

---

## 📌 Philosophy

- Composition over configuration
- Consistency over complexity
- Developer experience first
- Scalable architecture from day one

---

## 📄 License

MIT © Mateus Neiva
