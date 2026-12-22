import { defineConfig, devices } from '@playwright/test'

/*
 * Visual regression tests: one screenshot per story, compared with the
 * references committed in visual/__screenshots__. Licht ships on Tauri, so
 * every story is captured in both of its webview engines: Chromium (WebView2
 * on Windows) and WebKit (WKWebView on macOS, WebKitGTK on Linux).
 *
 * References are only valid when generated inside the official Playwright
 * image (see .github/workflows/update-screenshots.yml): fonts and
 * anti-aliasing differ between operating systems.
 */
const port = 6007

export default defineConfig({
  testDir: 'visual',
  snapshotPathTemplate: '{testDir}/__screenshots__/{projectName}/{arg}{ext}',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? [['html', { open: 'never' }], ['github']] : 'list',
  use: {
    baseURL: `http://localhost:${port}`
  },
  expect: {
    // WebKit's anti-aliasing varies by a few pixels between runs of the same
    // commit in the same image (5 pixels seen once in CI); a real visual
    // change moves far more than 20.
    toHaveScreenshot: { animations: 'disabled', caret: 'hide', maxDiffPixels: 20 }
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } }
  ],
  webServer: {
    command: `vite preview --outDir storybook-static --port ${port} --strictPort`,
    port,
    reuseExistingServer: !process.env.CI
  }
})
