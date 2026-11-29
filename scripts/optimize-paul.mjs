import { chromium } from 'playwright'
import { existsSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
const executablePath = [chromium.executablePath(), 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(existsSync)
const browser = await chromium.launch({ executablePath, headless: true })
const page = await browser.newPage()
await page.goto('http://127.0.0.1:5190')
for (const [source, name, width] of [['profile-avatar', 'profile-avatar', 800], ['profile-avatar', 'profile-small', 200], ['project-gsy', 'project-gsy', 1400]]) {
  const data = await page.evaluate(async ({ source, width }) => {
    const img = new Image()
    img.src = `/images/paul/${source}.png`
    await img.decode()
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = Math.round(img.height * width / img.width)
    canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
    return canvas.toDataURL('image/webp', .86).split(',')[1]
  }, { source, width })
  const bytes = Buffer.from(data, 'base64')
  writeFileSync(resolve(import.meta.dirname, `../public/images/paul/${name}.webp`), bytes)
  console.log(name, bytes.length, 'bytes')
}
await browser.close()
