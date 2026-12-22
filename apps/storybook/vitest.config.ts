import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { playwright } from '@vitest/browser-playwright'
import { defineConfig } from 'vitest/config'

/*
 * Runs every story as a test in real browsers. Licht ships on Tauri, so the
 * components must work in both of its webview engines: Chromium (WebView2 on
 * Windows) and WebKit (WKWebView on macOS, WebKitGTK on Linux).
 */
export default defineConfig({
  plugins: [storybookTest({ configDir: '.storybook' })],
  test: {
    name: 'storybook',
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' }, { browser: 'webkit' }]
    }
  }
})
