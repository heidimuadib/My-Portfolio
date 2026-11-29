import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import { createServer, defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const src = fileURLToPath(new URL('./src', import.meta.url))

/**
 * Writes dist/sitemap.xml, dist/llms.txt and dist/robots.txt from the route registry, the Work chapters
 * (src/app/sitemap.ts) and site.url (src/content/site.ts), so a new page, a chapter or a new domain is in
 * all three without anyone typing a URL twice.
 */
function sitemap(): Plugin {
  let outDir = 'dist'
  return {
    name: 'pv2-sitemap',
    apply: 'build',
    configResolved(config) {
      outDir = config.build.outDir
    },
    async closeBundle() {
      // Ship only verified portfolio assets; retain unused template assets in source for reference.
      const publicRoot = fileURLToPath(new URL('./public/', import.meta.url))
      const assets = [
        'favicon.svg',
        'fonts/geist-var.woff2',
        'fonts/newsreader-var.woff2',
        'fonts/newsreader-italic.woff2',
        'fonts/ibm-plex-mono-400.woff2',
        'fonts/ibm-plex-mono-500.woff2',
        'fonts/OFL-Geist.txt',
        'fonts/OFL-IBMPlexMono.txt',
        'fonts/OFL-Newsreader.txt',
        'images/paul/profile-avatar.webp',
        'images/paul/profile-small.webp',
        'images/paul/project-gsy.webp',
        'images/projects/apex-premium-roofing.webp',
        'images/projects/waterworks-management.webp',
        'images/projects/sparky-electrical.webp',
        'images/projects/hr-management-system.webp',
        'images/projects/emergency-plumber-au.webp',
        'images/projects/apex-premium-roofing-workflow.svg',
        'images/projects/emergency-plumber-au-workflow.svg',
        'images/projects/sparky-electrical-workflow.svg',
        'images/projects/property-search-skip-trace.png',
        'images/tools/gohighlevel.png',
        'images/tools/n8n.svg',
        'images/tools/nodejs.svg',
        'images/tools/postgresql.svg',
        'images/tools/react.svg',
        'images/tools/supabase.svg',
        'images/tools/twilio.svg',
        'images/tools/webhooks.svg',
        'images/projects/wealthtrack-logo.svg',
      ]
      // Every image the project data points to ships too, so a new project cannot go live with a missing
      // picture. A path with no file in public/ fails the build here.
      const projectImages: string[] = []
      // The reviver sees every string value after JSON decoding, so escaped paths are found too.
      JSON.parse(readFileSync(join(src, 'content', 'verified-projects.json'), 'utf8'), (_key, value: unknown) => {
        if (typeof value === 'string' && value.startsWith('/images/')) projectImages.push(value.slice(1))
        return value
      })
      for (const asset of new Set([...assets, ...projectImages])) {
        const destination = join(outDir, asset)
        mkdirSync(join(destination, '..'), { recursive: true })
        copyFileSync(join(publicRoot, asset), destination)
      }
      const server = await createServer({
        configFile: false,
        logLevel: 'silent',
        resolve: { alias: { '@': src } },
        server: { middlewareMode: true, hmr: false },
        appType: 'custom',
      })
      try {
        const { sitemapPaths, llmsTxt } = (await server.ssrLoadModule('/src/app/sitemap.ts')) as {
          sitemapPaths: () => string[]
          llmsTxt: () => string
        }
        const { profile: site } = (await server.ssrLoadModule('/src/content/portfolio.ts')) as { profile: { url: string } }
        const urls = sitemapPaths().map((path) => `  <url><loc>${site.url}${path}</loc></url>`)
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
        // Avoid invented canonical URLs until the owner supplies a production domain.
        if (site.url) writeFileSync(join(outDir, 'sitemap.xml'), xml)
        writeFileSync(join(outDir, 'llms.txt'), llmsTxt())
        writeFileSync(join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n${site.url ? `\nSitemap: ${site.url}/sitemap.xml\n` : ''}`)
        const { renderPage } = await server.ssrLoadModule('/src/app/prerender.tsx') as { renderPage: (path: string) => string }
        const { projects } = await server.ssrLoadModule('/src/content/portfolio.ts') as { projects: { id: string; title: string; description: string }[] }
        const template = readFileSync(join(outDir, 'index.html'), 'utf8')
        const escape = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
        for (const path of sitemapPaths()) {
          const project = projects.find(project => path === `/work/${project.id}`)
          let html = template.replace('<div id="root"></div>', `<div id="root">${renderPage(path)}</div>`)
          if (project) {
            const title = escape(`${project.title} | Paul Benjie Bongaos`)
            html = html.replace(/<title data-static-meta>[\s\S]*?<\/title>/, `<title data-static-meta>${title}</title>`)
              .replace(/(<meta data-static-meta name="description" content=")[^"]*/, `$1${escape(project.description)}`)
              .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
              .replace(/(<meta property="og:description" content=")[^"]*/, `$1${escape(project.description)}`)
          }
          const folder = path === '/' ? outDir : join(outDir, path.slice(1))
          mkdirSync(folder, { recursive: true })
          writeFileSync(join(folder, 'index.html'), html)
        }
      } finally {
        await server.close()
      }
    },
  }
}

/**
 * Inlines the entry stylesheet into index.html, so first paint waits on one request less (Lighthouse
 * render-blocking, 2026-10-03). The deploy CSP allows inline styles ('unsafe-inline' in style-src), so
 * no hash to keep in sync. The .css file still ships for anything that asks for it by URL.
 */
function inlineEntryCss(): Plugin {
  return {
    name: 'pv2-inline-entry-css',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        return html.replace(/<link rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*>/g, (tag, file: string) => {
          const asset = ctx.bundle?.[file]
          return asset?.type === 'asset' ? `<style>${String(asset.source)}</style>` : tag
        })
      },
    },
  }
}

const contactProxy = { '/api/contact': 'http://127.0.0.1:5192' }

export default defineConfig({
  server: { proxy: contactProxy },
  preview: { proxy: contactProxy },
  build: { sourcemap: true, copyPublicDir: false },
  plugins: [react(), tailwindcss(), sitemap(), inlineEntryCss()],
  resolve: {
    alias: { '@': src },
  },
  // Public maps: Lighthouse flags large first-party JS without them, and DevTools traces read as source.
})
