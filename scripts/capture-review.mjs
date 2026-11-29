import { chromium } from 'playwright'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
const executablePath = [chromium.executablePath(), 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'].find(existsSync)
const browser = await chromium.launch({ executablePath, headless: true })
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, colorScheme: 'dark', reducedMotion: 'reduce' })
await page.goto(process.env.BASE ?? 'http://127.0.0.1:5191', { waitUntil: 'networkidle' })
await page.locator('img').evaluateAll(async imgs => { await Promise.all(imgs.map(img => { img.loading = 'eager'; return img.decode() })) })
await page.screenshot({ path: resolve(import.meta.dirname, '../docs/validation/desktop-dark.png'), fullPage: true })
await page.screenshot({ path: resolve(import.meta.dirname, '../docs/validation/desktop-dark-viewport.png') })
await page.locator('#work').screenshot({ path: resolve(import.meta.dirname, '../docs/validation/selected-work-dark.png') })
await browser.close()
console.log('Captured final dark desktop and selected-work review images.')
