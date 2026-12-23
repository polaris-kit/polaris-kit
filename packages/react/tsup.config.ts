import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts', 'src/themes.ts'],
  format: ['cjs', 'esm'],
  dts: true,
  clean: true,
  external: ['react', 'react-dom', '@polaris-kit/themes'],
  // This ensures CSS is extracted to a single file
  injectStyle: false
})
