import { defineConfig } from 'tsup'

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    tokens: 'src/tokens/index.ts',
    themes: 'src/themes/index.ts',
    specs: 'src/specs/index.ts'
  },
  format: ['cjs', 'esm'],
  dts: true,
  clean: true,
  sourcemap: true,
  // The entries share the same objects, so a theme is equal to itself whichever entry it comes from.
  splitting: true,
  treeshake: true
})
