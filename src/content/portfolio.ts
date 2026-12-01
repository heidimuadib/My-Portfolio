import sourceProjects from './verified-projects.json'

export const profile = {
  name: 'Paul Benjie Bongaos',
  role: 'AI Automation Specialist · GoHighLevel Expert · Full Stack Developer',
  email: 'paul.bongaos.work@gmail.com',
  phone: '+63 994 471 4053',
  location: 'Calape, Bohol, Philippines',
  description:
    'I connect AI, automation, and custom software to help teams turn disconnected processes into dependable everyday operations.',
  // A canonical domain and social profiles have not been verified.
  url: '',
}

export const emailHref = `mailto:${profile.email}?subject=Let%E2%80%99s%20build%20a%20better%20system`

export type Project = {
  id: string
  number: string
  category: string
  eyebrow: string
  title: string
  description: string
  detail: string
  tools: string[]
  classification: string
  image?: string
  workflowDiagram?: { src: string; width: number; height: number; alt: string }
  imageAlt?: string
  imageLabel?: string
  liveLink?: string
  /** true keeps the project in the data but off the site (cards, case-study URL, sitemap). */
  hidden?: boolean
  /** Several diagrams shown in one switchable viewer (takes the place of workflowDiagram in a written case study). */
  diagramSet?: { label: string; src: string; width: number; height: number; alt: string }[]
  /** Adds a "Raw prompt" tab after the diagramSet images, shown as plain text. */
  rawPrompt?: string
  /** App screenshots shown as a swipeable row in the case study, in place of the card visual. */
  screens?: { src: string; alt: string }[]
  visualSteps?: string[]
  visualLabel?: string
  groupedProjects?: { title: string; copy: string }[]
  caseStudy: null | {
    intro: string
    problem: string
    role: string
    workflow: string[]
    implementation: string[]
    challenges: string
    outcome: string
    metrics?: string[]
  }
}

export const projects: Project[] = (sourceProjects as Project[]).filter((project) => !project.hidden)

export const navigation = [
  ['home', 'Home'],
  ['work', 'Selected Work'],
  ['services', 'Services'],
  ['stack', 'Tech Stack'],
  ['about', 'About'],
  ['contact', 'Contact'],
] as const

export const services = [
  {
    title: 'AI & communication workflows',
    text: 'Connect lead intake, AI calling, transcripts, and human review for teams handling customer conversations.',
    tools: 'Bland AI · Twilio · Webhooks',
    icon: 'ai',
  },
  {
    title: 'GoHighLevel & CRM systems',
    text: 'Give service businesses a clear path from first inquiry to follow-up, quotes, and the next job.',
    tools: 'GoHighLevel · Make · Slack API',
    icon: 'crm',
  },
  {
    title: 'Business process automation',
    text: 'Connect repetitive operational steps, with validation and notifications that keep your team in the loop.',
    tools: 'n8n · Make · Airtable',
    icon: 'flow',
  },
  {
    title: 'APIs & custom integrations',
    text: 'Make business tools share the right data through connected APIs, webhooks, and reliable routing.',
    tools: 'REST APIs · Webhooks · Supabase',
    icon: 'api',
  },
  {
    title: 'Internal tools & data systems',
    text: 'Turn fragmented records into useful dashboards, catalog workflows, and tools built for daily operations.',
    tools: 'PostgreSQL · Supabase · SQL',
    icon: 'data',
  },
  {
    title: 'Full stack development',
    text: 'Build practical web applications with role-based access, backend logic, and interfaces shaped around real work.',
    tools: 'React · Node.js · PHP · MySQL',
    icon: 'web',
  },
]

export const stack = [
  { name: 'Automation & CRM', tools: ['n8n', 'GoHighLevel', 'Make', 'Zapier', 'Airtable'] },
  { name: 'AI & communications', tools: ['Bland AI', 'Twilio', 'REST APIs', 'Webhooks'] },
  { name: 'Frontend', tools: ['HTML', 'CSS', 'React', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind CSS'] },
  { name: 'Backend & data', tools: ['Node.js', 'PHP', 'Laravel', 'Supabase', 'PostgreSQL', 'MySQL', 'IndexedDB'] },
  { name: 'Commerce & operations', tools: ['Shopify', 'Stripe', 'CSV / XLSX', 'Data reconciliation'] },
  { name: 'Development assistants', tools: ['Claude Code', 'Cursor', 'Lovable', 'ChatGPT', 'Gemini'] },
]

export const principles = [
  {
    title: 'Understand the operation.',
    text: 'Start with the people, data, and failure points. Audit what exists before adding another tool.',
  },
  {
    title: 'Connect the critical path.',
    text: 'Build a dependable flow end to end, with human review where a decision needs judgment.',
  },
  {
    title: 'Make it maintainable.',
    text: 'Use clear states, permissions, fallback paths, and QA so the system holds up in daily use.',
  },
]
