import { createServer } from 'node:http'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

createServer(async (request, response) => {
  const reply = (status, success = false) => {
    response.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
    response.end(JSON.stringify({ success }))
  }

  if (request.url !== '/api/contact') return reply(404)
  if (request.method !== 'POST') return reply(405)
  if (request.headers['content-type']?.split(';')[0].trim() !== 'application/json') return reply(415)

  let body = ''
  let data
  try {
    request.setEncoding('utf8')
    for await (const chunk of request) {
      body += chunk
      if (Buffer.byteLength(body) > 16384) return reply(413)
    }
    data = JSON.parse(body)
  } catch {
    return reply(400)
  }

  if (!data || typeof data !== 'object' || Array.isArray(data)) return reply(400)
  if (data.website) return reply(200, true)

  const field = key => typeof data[key] === 'string' ? data[key].trim() : ''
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
}).listen(Number(process.env.CONTACT_PORT ?? 5192), '127.0.0.1')
