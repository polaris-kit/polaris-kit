import { defineConfig } from 'vitest/config'

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
    // Keep CSS-module class names readable (`styles.solid` -> "solid") so tests can assert them.
    css: { include: [/\.module\.css$/u], modules: { classNameStrategy: 'non-scoped' } }
  }
})
