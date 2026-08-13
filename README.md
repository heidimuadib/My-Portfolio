# Paul Bongaos — Portfolio

A project-first portfolio for an automation engineer and full-stack developer. Built with Next.js 16 and React 19.

## Design

The redesign uses an editorial warm-neutral visual system, a single vermilion accent, responsive project layouts, and persistent light/dark themes. The audit and implementation prompt are documented in [DESIGN_BRIEF.md](./DESIGN_BRIEF.md).

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact form

Set the webhook endpoint in `.env.local`:

```text
N8N_WEBHOOK_URL=https://your-webhook.example
```

The API validates field lengths and email format, uses a honeypot, avoids logging submitted personal data, and times out stalled webhook requests.

## Checks

```bash
npm run lint
npm run build
```
