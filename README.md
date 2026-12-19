# ✨ Polaris UI

[![npm version](https://img.shields.io/npm/v/@polaris-kit/react.svg)](https://www.npmjs.com/package/@polaris-kit/react)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue.svg)](https://www.typescriptlang.org/)
[![Monorepo](https://img.shields.io/badge/monorepo-turborepo-black.svg)](https://turbo.build/repo)
[![Chromatic](https://img.shields.io/badge/storybook-chromatic-ff4785.svg)](https://main--6a6a03885409ae6257b04aac.chromatic.com)

---

A modern, composable and accessible React component library built for scalability, performance and developer experience.

> Built with a monorepo architecture using Turborepo, pnpm and Changesets.
>
> 📚 [Live documentation (Storybook)](https://main--6a6a03885409ae6257b04aac.chromatic.com)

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
polaris-ui/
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

## 🚀 Getting Started

```
pnpm install
pnpm dev
```

Storybook (local docs):

```
pnpm --filter polaris-storybook dev
```

Documentation is published automatically to **Chromatic** on every push to `main`:

**→ [https://main--6a6a03885409ae6257b04aac.chromatic.com](https://main--6a6a03885409ae6257b04aac.chromatic.com)**

---

## 📦 Packages

- `@polaris-kit/react` → React components
- `@polaris-kit/tokens` → Design tokens
- `@polaris-kit/themes` → Theme engine + light/dark themes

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
- Publish Storybook (Chromatic)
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

MIT © Polaris UI
