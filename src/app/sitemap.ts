import { profile, projects } from '@/content/portfolio'

/** Every indexable path: each built page (drafts are placeholders) plus each Work chapter. Read at build by vite.config.ts. */
export function sitemapPaths(): string[] {
  return ['/', ...projects.map(project => `/work/${project.id}`)]
}

/**
 * /llms.txt (llmstxt.org): the site in Markdown for AI agents, from the same registry as the sitemap,
 * so a new page or chapter shows up here without anyone typing it twice. Read at build by vite.config.ts.
 */
export function llmsTxt(): string {
  const link = (label: string, path: string, about: string) => `- [${label}](${profile.url}${path}): ${about}`
  return [
    `# ${profile.name}`,
    '',
    `> ${profile.description}`,
    '',
    `${profile.role}, ${profile.location}. Email: ${profile.email}`,
    '',
    '## Pages',
    '',
    link('Portfolio', '/', profile.description),
    '',
    '## Work',
    '',
    ...projects.map(project => link(project.title, `/work/${project.id}`, project.description)),
    '',
  ].join('\n')
}
