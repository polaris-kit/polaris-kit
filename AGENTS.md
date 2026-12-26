# AGENTS.md

Project guide for coding agents working on Polaris. General working rules live in `CLAUDE.md`; this file covers how this repository is built.

## What Polaris is

A React UI library for personal projects (portfolio, Softness, the Licht launcher). Its differentiator is visual **style variants**: the same components render in different looks without changing their API.

The look is set on three independent axes, all applied as CSS custom properties:

| Axis   | Variables          | Applied with  | Values                                         |
| ------ | ------------------ | ------------- | ---------------------------------------------- |
| Theme  | `--color-*`        | `applyTheme`  | `light`, `dark`, `paperLight`, `paperDark`     |
| Style  | `--style-*`        | `applyStyle`  | `standard`, `soft`, `brutal`, `glass`, `block` |
| Accent | `--color-primary*` | `applyAccent` | `blue`, `green`, `ink`, `olive`                |

`brutal` on the paper themes with the `olive` accent is the portfolio (mateusneiva.com) look.

## Repository layout

pnpm workspace with Turborepo:

- `packages/core`: `@polaris-kit/core`, what Polaris looks like, for any platform. No UI framework here. Each folder of `src` only imports from the ones above it:
  - `tokens`: raw design tokens (colors, spacing, typography, radius, shadows, motion...).
  - `themes`: themes, styles, accents and the engine that writes them as CSS variables (`engine`).
  - `specs`: sizes and colors of each component, without CSS. Internal: exported as `@polaris-kit/core/specs`, with a format that may still change.
- `packages/react`: `@polaris-kit/react`, the components (`src/components/<name>/`).
- `packages/tokens` and `packages/themes`: re-export `@polaris-kit/core/tokens` and `/themes`, for apps that still install them. They go away in 2.0; don't add code there.
- `apps/storybook`: Storybook for all packages, with toolbars for theme, style and accent. Docs in `apps/storybook/docs` (see `contributing.mdx` for the branch and PR workflow).

## Commands

Run from the repository root. Node `>=24` and pnpm 12 (`packageManager` in `package.json`; pnpm settings live in `pnpm-workspace.yaml`); do not use npm or yarn.

```bash
pnpm install
pnpm build:packages   # build tokens, themes and react
pnpm check-types      # tsc in every package
pnpm lint             # oxlint
pnpm test             # Vitest in every package
pnpm build:storybook  # static Storybook
pnpm changeset        # describe a change for release
pnpm generate:specs   # write the component CSS that comes from the specs
```

`test` and `check-types` depend on the packages' builds through Turbo, so `@polaris-kit/react` tests use the built `@polaris-kit/core`.

## Conventions

### Components (`packages/react/src/components/<name>/`)

Each component folder has the same files:

- `<name>.tsx`: the component, `React.forwardRef`, props exported as `<Name>Props`.
- `<name>.module.css`: styles. Read `--style-*` and `--color-*` variables, with a fallback to the standard look when the style does not set one.
- `<name>.stories.tsx`: Storybook stories, picked up by `apps/storybook`.
- `<name>.test.tsx`: Vitest + Testing Library, testing behavior through roles and accessible names. Every component has one; new components must too.
- `index.ts`: re-exports; every component is also exported from `packages/react/src/index.ts`.

Components add a global `polaris-<name>` class next to the module class, so consumers can target them.

### Component specs (`packages/core/src/specs/<name>.ts`)

A spec has the sizes, theme colors and style tokens of each part and state of a component, with no CSS. Layout and behavior stay in the component. Button, Input and Switch have one; the others still keep these values in their CSS.

`<name>.generated.module.css` is written from the spec and declares variables such as `--switch-thumb-size`, which `<name>.module.css` gets with `composes` and reads. Don't edit it: change the spec and run `pnpm generate:specs`. `specs.test.ts` fails when it is out of date. The variables go on the component, not on `:root`, so a theme applied to part of the page still works.

### Providers (`packages/react/src/provider/`)

Providers render no element of their own, so they have no `forwardRef`, CSS module or stories. They keep the same `<name>.tsx`, `<name>.test.tsx` and `index.ts` files and are exported from `packages/react/src/index.ts`. `PolarisProvider` renders the output of `getThemeCss` in a `<style>` tag on `:root` and uses no hooks, so it also works in React Server Components.

### Color mode (`packages/react/src/color-mode/`)

`ColorModeScript` (an inline script for `<head>`) and `useColorMode` share the `data-color-mode` attribute on `<html>` and the `localStorage` key in `color-mode.ts`. The hook keeps its state there, with `useSyncExternalStore`, so `PolarisProvider` stays free of hooks and context.

### Themes and styles

- Every theme must define the same color keys as `lightTheme`, and every style the same token keys as `standard`. A built-in theme also sets its `mode` and is listed in `themes` (`packages/core/src/themes/themes/index.ts`). Tests in `packages/core/src/themes/engine/engine.test.ts` enforce this, so a new key goes into all of them.
- A `--color-*` used in component CSS must exist in the themes. The Button has a contract test for this (`button.colors.test.ts`).
- Tokens and built-in styles are defined without CSS: numbers in pixels, names of tokens and theme colors, and lists (`foundation` in `packages/core/src/tokens`, the `*Definition` objects in `packages/core/src/themes/styles`). CSS is written from them, by `packages/core/src/tokens/css.ts` and `defineStyle`, so other platforms can use the same source. Don't put a CSS string in a definition.
- Custom styles are built with `createStyle`; see `packages/core/README.md`.

### Tooling

- Formatting with oxfmt and linting with oxlint, both run on staged files by husky + lint-staged.
- Commit messages follow Conventional Commits, checked by commitlint.
- Every user-facing change to a package needs a changeset (`pnpm changeset`). The published packages are versioned together (`fixed` in `.changeset/config.json`).
- CI (`.github/workflows/ci.yml`) runs lint, typecheck, tests, the package build, the story tests in Chromium and WebKit and the visual tests (`pnpm --filter polaris-storybook test:visual`, references in `apps/storybook/visual/__screenshots__`; add the `update-screenshots` label to a PR to regenerate them); `pages.yml` publishes Storybook to GitHub Pages from `main`; `release.yml` versions and publishes from `main` with Changesets.
