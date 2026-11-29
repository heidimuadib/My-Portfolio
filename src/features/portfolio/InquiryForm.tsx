import { useRef, useState, type FormEvent } from 'react'

export function InquiryForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error' | 'limited'>('idle')
  const sending = useRef(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending.current) return
    const form = event.currentTarget
    sending.current = true
    setStatus('sending')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        signal: AbortSignal.timeout(15000),
      })
      if (response.status === 429) {
        setStatus('limited')
        return
      }
      if (!response.ok || (await response.json()).success !== true) throw new Error('Delivery failed')
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    } finally {
      sending.current = false
    }
  }

  return (
    <form className="inquiry-form" onSubmit={submit} aria-labelledby="inquiry-heading">
      <h3 id="inquiry-heading">Tell me about your project</h3>
      <div className="inquiry-person">
        <label>Name <input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>Work email <input name="email" type="email" autoComplete="email" required maxLength={160} /></label>
      </div>
      <label>Company or website (optional) <input name="subject" maxLength={160} /></label>
      <label>What would you like to build or automate?
        <textarea name="message" required maxLength={3000} rows={5} />
      </label>
      <div hidden>
        <label>Leave this blank <input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button className="button button-primary" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send inquiry'}
      </button>
      <div role="status">
        {status === 'sent' && 'Thanks! Your inquiry was sent.'}
        {status === 'limited' && 'Too many attempts. Wait a minute and try again.'}
        {status === 'error' && 'Your inquiry could not be sent. Try again or use the email link.'}
      </div>
    </form>
  )
}
