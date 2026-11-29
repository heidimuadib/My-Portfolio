import { chromium } from 'playwright'
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
const root = resolve(import.meta.dirname, '..')
const out = resolve(root, 'docs/validation')
mkdirSync(out, { recursive: true })
const candidates = [chromium.executablePath(), 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe']
const executablePath = candidates.find(existsSync)
if (!executablePath) throw new Error('No installed Chromium browser available')
const browser = await chromium.launch({ executablePath, headless: true })
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, colorScheme: 'light', reducedMotion: 'reduce' })
const errors = []
const checks = []
page.on('pageerror', e => errors.push(e.message))
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
const check = (ok, name) => { checks.push({ name, passed: !!ok }); console.log(`${ok ? 'PASS' : 'FAIL'} ${name}`) }
const base = process.env.BASE ?? 'http://127.0.0.1:5190'
await page.goto(base, { waitUntil: 'networkidle' })
await page.locator('img').evaluateAll(async imgs => { await Promise.all(imgs.map(img => { img.loading = 'eager'; return img.decode() })) })
await page.screenshot({ path: resolve(out, 'desktop-light.png'), fullPage: true })
await page.screenshot({ path: resolve(out, 'desktop-viewport.png') })

// Home tab isolation + Top 3 featured projects
check(await page.locator('#home').count() === 1 && await page.locator('#about').count() === 0 && await page.locator('#work').count() === 0, 'Home tab renders only Home content (isolated from Work/About tabs)')
check(await page.locator('.project-card').count() === 3, 'Home tab showcases top three featured projects')
check(await page.locator('#project-property-search-skip-trace').count() === 1 && await page.locator('#project-supplier-catalog-shipping').count() === 0, 'Home featured Top 3 includes Property Search & Skip Trace Automation')
check(await page.locator('h1').count() === 1, 'One primary heading on Home')
check(await page.evaluate(() => document.documentElement.dataset.theme) === 'light', 'System light preference on first load')
check(!/PLACEHOLDER|Your Name|example\.com|Your Brand|coaches and agencies|booked call|Build it once\.|Run it forever\.|Hermes AI|Lightspeed X-Series/.test(await page.locator('body').innerText()), 'No visible template identity, placeholders, or reference-site copy')

const mainNav = page.getByRole('navigation', { name: 'Main navigation' })
const homeLink = mainNav.getByRole('link', { name: /Home/ })
const workLink = mainNav.getByRole('link', { name: /Selected Work/ })
check(await homeLink.getAttribute('href') === '/#home' && await workLink.getAttribute('href') === '/#work', 'Home and Selected Work target distinct tabs')

// Tech Stack tab check
await mainNav.getByRole('link', { name: /Tech Stack/ }).click()
check(await page.locator('#stack').count() === 1 && await page.locator('#home').count() === 0, 'Tech Stack tab renders isolated stack view')
check(await page.locator('#stack').getByText('HTML', { exact: true }).count() === 1, 'HTML appears in the tech stack')
check(await page.locator('#stack').getByText('CSS', { exact: true }).count() === 1, 'CSS appears in the tech stack')

// Selected Work tab: all 13 projects + filters + dialogs
await workLink.click()
check(new URL(page.url()).hash === '#work' && await page.locator('#work').count() === 1 && await page.locator('#home').count() === 0, 'Selected Work tab renders isolated work view')
await page.locator('img').evaluateAll(async imgs => { await Promise.all(imgs.map(img => { img.loading = 'eager'; return img.decode() })) })
await page.screenshot({ path: resolve(out, 'desktop-work.png'), fullPage: true })
check(await page.locator('.project-card').count() === 13, 'All thirteen selected-work projects render in Selected Work tab')
check(await page.locator('.work-filters').getByRole('button', { name: 'Product', exact: true }).count() === 0 && await page.locator('.work-filters').getByRole('button', { name: 'Operations', exact: true }).count() === 0, 'Product and Operations filter tabs removed')
await page.getByRole('button', { name: 'Automation', exact: true }).click()
check(await page.locator('.project-card').count() === 6, 'Automation filter selects six automation projects (including Multi-Business Operations)')
await page.getByRole('button', { name: 'Full Stack', exact: true }).click()
check(await page.locator('.project-card').count() === 5, 'Full Stack filter selects five full-stack projects (including WealthTrack, GSY, Waterworks, HR)')
await page.getByRole('button', { name: 'Data', exact: true }).click()
check(await page.locator('.project-card').count() === 2, 'Data filter selects two data projects')
await page.getByRole('button', { name: 'All work', exact: true }).click()

const hrImage = page.locator('[data-project-id="hr-management-system"] .screenshot-visual img')
check(await hrImage.getAttribute('src') === '/images/projects/hr-management-system.webp', 'HR card shows its original screenshot')
for (const [id, host] of [
  ['apex-premium-roofing', 'apex-premium-roofing.vercel.app'],
  ['sparky-electrical', 'sparky-au.vercel.app'],
  ['emergency-plumber-au', 'emergency-plumber-au.vercel.app'],
]) {
  const website = page.locator(`[data-project-id="${id}"]`).getByRole('link', { name: /website/i })
  check(await website.isVisible() && await website.getAttribute('href') === `https://${host}/`, `${id}: card links directly to website`)
}

for (const card of await page.locator('.project-case-link').all()) {
  const label = await card.getAttribute('aria-label')
  await card.scrollIntoViewIfNeeded()
  const scrollBefore = await page.evaluate(() => window.scrollY)
  await card.click()
  await page.locator('dialog[open]').waitFor({ state: 'visible' })
  await page.keyboard.press('Tab')
  check(await page.evaluate(() => !!document.activeElement?.closest('dialog')), `${label}: keyboard focus stays in dialog`)
  check(await page.locator('dialog[open]').count() === 1, `${label}: detail opens`)
  check(await page.locator('dialog').evaluate(el => el.scrollWidth <= el.clientWidth), `${label}: detail has no overflow`)
  await page.keyboard.press('Escape')
  await page.locator('dialog').waitFor({ state: 'detached' })
  await page.waitForTimeout(50)
  check(await card.evaluate(el => document.activeElement === el), `${label}: closing restores card focus`)
  check(Math.abs(await page.evaluate(() => window.scrollY) - scrollBefore) < 8, `${label}: closing preserves selected-work scroll position`)
  check(await page.locator('dialog[open]').count() === 0, `${label}: Escape closes`)
}

const contactAutomationCard = page.getByRole('link', { name: 'View Portfolio Contact Flow case study' })
await contactAutomationCard.scrollIntoViewIfNeeded()
const contactAutomationScroll = await page.evaluate(() => window.scrollY)
await contactAutomationCard.click()
await page.getByRole('button', { name: 'Close case study' }).click()
await page.locator('dialog[open]').waitFor({ state: 'detached' })
check(Math.abs(await page.evaluate(() => window.scrollY) - contactAutomationScroll) < 8, 'Portfolio Contact Flow: X close preserves selected-work scroll position')
check(await contactAutomationCard.evaluate(el => document.activeElement === el), 'Portfolio Contact Flow: X close restores project focus')

await page.goto(base + '/#work', { waitUntil: 'networkidle' })
const hashContactAutomationCard = page.getByRole('link', { name: 'View Portfolio Contact Flow case study' })
await hashContactAutomationCard.scrollIntoViewIfNeeded()
const hashContactAutomationScroll = await page.evaluate(() => window.scrollY)
await hashContactAutomationCard.click()
await page.getByRole('button', { name: 'Close case study' }).click()
await page.locator('dialog[open]').waitFor({ state: 'detached' })
await page.waitForTimeout(100)
check(new URL(page.url()).hash === '#work', 'Portfolio Contact Flow: X close returns to #work')
check(Math.abs(await page.evaluate(() => window.scrollY) - hashContactAutomationScroll) < 8, 'Portfolio Contact Flow: X close from #work preserves card scroll position')

// Dark theme + Home screenshot
await homeLink.click()
await page.getByRole('button', { name: 'Switch to dark mode' }).click()
await page.reload({ waitUntil: 'networkidle' })
await page.locator('img').evaluateAll(async imgs => { await Promise.all(imgs.map(img => { img.loading = 'eager'; return img.decode() })) })
check(await page.evaluate(() => document.documentElement.dataset.theme) === 'dark', 'Theme choice persists after reload')
await page.evaluate(() => { document.activeElement?.blur(); window.scrollTo({ top: 0, behavior: 'instant' }) })
await page.screenshot({ path: resolve(out, 'desktop-dark.png'), fullPage: true })

for (const width of [320, 375, 540, 768, 1024, 1440, 1920]) {
  await page.setViewportSize({ width, height: 900 })
  const overflow = await page.evaluate(() => [...document.querySelectorAll('body *')].filter(el => {
    const rect = el.getBoundingClientRect()
    return rect.width > 0 && (rect.left < -1 || rect.right > document.documentElement.clientWidth + 1)
  }).slice(0, 5).map(el => `${el.tagName.toLowerCase()}.${typeof el.className === 'string' ? el.className.trim().replaceAll(' ', '.') : ''}`))
  check(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), `No horizontal overflow at ${width}px${overflow.length ? `: ${overflow.join(', ')}` : ''}`)
  check(await page.locator('img').evaluateAll(imgs => imgs.every(img => img.complete && img.naturalWidth > 0)), `Images load at ${width}px`)
}

await page.setViewportSize({ width: 375, height: 812 })
await page.getByRole('button', { name: 'Open navigation' }).click()
await page.getByRole('link', { name: 'Services' }).click()
check(await page.getByRole('button', { name: 'Open navigation' }).getAttribute('aria-expanded') === 'false', 'Mobile menu closes on selection')
check(await page.locator('nav a[aria-current]').innerText().then(t => t.includes('Services')), 'Navigation marks selected section')
await page.getByRole('button', { name: 'Open navigation' }).click()
await page.keyboard.press('Escape')
check(await page.getByRole('button', { name: 'Open navigation' }).evaluate(el => el === document.activeElement), 'Mobile Escape returns focus to menu trigger')

await page.goto(base + '/work/apex-premium-roofing', { waitUntil: 'networkidle' })
check(await page.locator('dialog[open]').count() === 1, 'Direct case-study URL opens detail')
await page.screenshot({ path: resolve(out, 'mobile-case-study.png') })
await page.getByRole('button', { name: 'Close case study' }).click()
check(new URL(page.url()).hash === '#work', 'Direct detail close returns to selected work')

await page.goto(base + '/#contact', { waitUntil: 'networkidle' })
check(await page.locator('a[href^="mailto:paul.bongaos.work@gmail.com"]').count() > 0, 'Contact tab uses verified email')
check((await page.locator('#contact').innerText()).includes('Your next system,'), 'Contact tab renders authored copy')
await page.setViewportSize({ width: 1440, height: 900 })
check(await page.locator('.contact-channel-body strong').first().evaluate(el => {
  const style = getComputedStyle(el)
  return el.getBoundingClientRect().height <= parseFloat(style.lineHeight) * 1.4
}), 'Contact email fits on a single line on desktop')
await page.screenshot({ path: resolve(out, 'desktop-contact-dark.png') })
await page.getByRole('button', { name: 'Switch to light mode' }).click()
await page.evaluate(() => document.activeElement?.blur())
await page.screenshot({ path: resolve(out, 'desktop-contact.png') })
await page.getByRole('button', { name: 'Switch to dark mode' }).click()
await page.setViewportSize({ width: 375, height: 812 })

await page.goto(base, { waitUntil: 'networkidle' })
await page.screenshot({ path: resolve(out, 'mobile-dark.png'), fullPage: true })
await page.getByRole('button', { name: 'Open navigation' }).click()
await page.getByRole('button', { name: 'Switch to light mode' }).click()
await page.getByRole('button', { name: 'Close navigation' }).click()
await page.screenshot({ path: resolve(out, 'mobile-light.png'), fullPage: true })
await page.screenshot({ path: resolve(out, 'mobile-viewport.png') })

const brokenAnchors = await page.locator('a[href^="#"]').evaluateAll(links => links.filter(link => !document.getElementById(link.hash.slice(1))).map(link => link.href))
check(brokenAnchors.length === 0, 'All in-page skip/hash anchors resolve')

await page.goto(base + '/does-not-exist', { waitUntil: 'networkidle' })
check(await page.getByRole('heading', { name: 'This page isn’t here.' }).count() === 1, 'Unknown route has useful fallback')
check(errors.length === 0, `No browser runtime or console errors: ${errors.join('; ')}`)

const system = await browser.newContext({ colorScheme: 'dark' })
const systemPage = await system.newPage()
await systemPage.goto(base, { waitUntil: 'networkidle' })
check(await systemPage.evaluate(() => document.documentElement.dataset.theme) === 'dark', 'Fresh visitor follows system dark theme')
await systemPage.emulateMedia({ colorScheme: 'light' })
await systemPage.waitForFunction(() => document.documentElement.dataset.theme === 'light')
check(true, 'Unselected theme follows system changes')
await system.close()

writeFileSync(resolve(out, 'results.json'), JSON.stringify({ checks, errors }, null, 2))
await browser.close()
if (checks.some(c => !c.passed)) process.exitCode = 1
