import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
const root = resolve(import.meta.dirname, '..')
const dist = resolve(root, 'dist')
const projects = JSON.parse(readFileSync(resolve(root, 'src/content/verified-projects.json'), 'utf8'))
assert(!existsSync(resolve(dist, 'demos')), 'Demo pages must not be published')
assert(!existsSync(resolve(dist, 'images/brand')), 'Template branding must not be published')
const home = readFileSync(resolve(dist, 'index.html'), 'utf8')
assert(home.includes('Automation and full-stack software for teams running real operations.'), 'Home hero heading should be statically rendered')
assert(home.includes('Flagship systems &amp; automations.'), 'Home featured-work section should be statically rendered')
assert(!/PLACEHOLDER|Your Name|example\.com/.test(home), 'Production HTML must not contain placeholders')
for (const project of projects) {
  const html = readFileSync(resolve(dist, 'work', project.id, 'index.html'), 'utf8')
  if (project.image) {
    assert(existsSync(resolve(dist, '.' + project.image)), `Missing production image for ${project.title}`)
    assert(html.includes(`src="${project.image}"`), `Missing prerendered image for ${project.title}`)
  }
  assert(html.includes('Systems made for real operations.'), `Selected Work view missing on work route: ${project.id}`)
  assert(html.includes(project.title.replaceAll('&', '&amp;')), `Prerender missing: ${project.id}`)
  assert(html.includes('<title data-static-meta>' + project.title.replaceAll('&', '&amp;')), `Route-specific title missing: ${project.id}`)
}
const images = readdirSync(resolve(dist, 'images/paul'))
assert(images.every(name => name.endsWith('.webp')), 'Only optimized images should ship')
console.log(`PASS production: ${projects.length + 1} prerendered routes, isolated Home & Work views, unique case titles, optimized image allowlist.`)
