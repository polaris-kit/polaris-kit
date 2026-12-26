# Component specs

What the Polaris components look like, without CSS: sizes in pixels, theme colors by name and tokens of the active style, for each part and state. Every platform draws its components from these specs, so they stay the same.

They are internal for now, in `@polaris-kit/core/specs`: the format may change in any release. `@polaris-kit/react` ships the CSS generated from them.

## Changing a component

1. Edit its spec in `<name>.ts`.
2. Run `pnpm generate:specs` from the repository root, which writes `packages/react/src/components/<name>/<name>.generated.module.css`.

A test in `@polaris-kit/react` fails when the generated CSS is out of date.
