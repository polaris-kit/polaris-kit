import { readFileSync } from 'node:fs'

import { expect, test } from '@playwright/test'

interface IndexEntry {
  id: string
  type: 'story' | 'docs'
}

// The built Storybook lists every story; run `pnpm build` first.
const index = JSON.parse(
  readFileSync(new URL('../storybook-static/index.json', import.meta.url), 'utf8')
) as { entries: Record<string, IndexEntry> }

const stories = Object.values(index.entries).filter((entry) => entry.type === 'story')

for (const { id } of stories) {
  test(id, async ({ page }) => {
    await page.goto(`/iframe.html?id=${id}&viewMode=story`)
    await page.locator('#storybook-root > *').first().waitFor()
    await page.evaluate(() => document.fonts.ready)

    await expect(page).toHaveScreenshot(`${id}.png`, { fullPage: true })
  })
}
