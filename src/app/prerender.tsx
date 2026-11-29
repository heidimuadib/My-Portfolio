import { renderToString } from 'react-dom/server'
import { MemoryRouter, Route, Routes } from 'react-router'
import { Portfolio } from '@/features/portfolio/Portfolio'

/** Static content for crawlers and fast first paint; the client enables interactions. */
export function renderPage(path: string): string {
  return renderToString(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/work/:chapter" element={<Portfolio />} />
      </Routes>
    </MemoryRouter>,
  ).replace(/<title>[\s\S]*?<\/title>|<meta\b[^>]*>/g, '')
}
