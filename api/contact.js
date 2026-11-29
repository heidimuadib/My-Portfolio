// Vercel serverless function behind the contact form (POST /api/contact). Same checks as
// deploy/contact-server.mjs (used for self-hosting) and the previous site's route: it forwards the
// inquiry to the webhook in the N8N_WEBHOOK_URL environment variable set in the Vercel project.
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const reply = (status, success = false) =>
  Response.json({ success }, { status, headers: { 'Cache-Control': 'no-store' } })

export async function POST(request) {
  if (request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') return reply(415)

  let data
  try {
    const body = await request.text()
    if (Buffer.byteLength(body) > 16384) return reply(413)
    data = JSON.parse(body)
  } catch {
    return reply(400)
  }

  if (!data || typeof data !== 'object' || Array.isArray(data)) return reply(400)
  // Silently accept bot submissions so the honeypot is not discoverable.
  if (data.website) return reply(200, true)

  const field = (key) => (typeof data[key] === 'string' ? data[key].trim() : '')
  const name = field('name')
  const email = field('email')
  const subject = field('subject')
  const message = field('message')

  if (!name || name.length > 100 || email.length > 160 || !emailPattern.test(email)
      || subject.length > 160 || !message || message.length > 3000) return reply(400)

  const webhook = process.env.N8N_WEBHOOK_URL
  if (!webhook) return reply(503)
  try {
    const result = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, subject, message, source: 'Portfolio Website', timestamp: new Date().toISOString() }),
      redirect: 'error',
      signal: AbortSignal.timeout(10000),
    })
    if (!result.ok) return reply(502)
    return reply(200, true)
  } catch {
    return reply(502)
  }
}
