"use client";

import { useScrollReveal } from "../hooks";

const CAPABILITIES = [
  {
    number: "01",
    title: "Automation",
    description: "Lead capture, routing, CRM orchestration, alerts, and multi-step operational workflows.",
    tools: ["n8n", "GoHighLevel", "Make", "Zapier", "Airtable", "Slack", "Webhooks"],
  },
  {
    number: "02",
    title: "Product interfaces",
    description: "Responsive web experiences and practical dashboards designed around real user tasks.",
    tools: ["React", "Next.js", "JavaScript", "TypeScript", "HTML", "CSS", "Tailwind"],
  },
  {
    number: "03",
    title: "Backend systems",
    description: "APIs, data models, authentication, integrations, and deployment foundations.",
    tools: ["Node.js", "Python", "PHP", "PostgreSQL", "MySQL", "Supabase", "Docker"],
  },
];

export default function Skills() {
  const ref = useScrollReveal();

  return (
    <section className="section toolkit-section" id="toolkit" ref={ref} aria-labelledby="toolkit-title">
      <div className="section-heading section-heading-split reveal">
        <div>
          <p className="eyebrow">Toolkit</p>
          <h2 id="toolkit-title">Capabilities, not percentages.</h2>
        </div>
        <p>
          I choose tools for the constraints of the system. These are the ones I use
          most often to move from idea to reliable implementation.
        </p>
      </div>

      <div className="capability-grid">
        {CAPABILITIES.map((capability, index) => (
          <article
            className="capability-card reveal"
            style={{ "--reveal-delay": `${index * 90}ms` }}
            key={capability.title}
          >
            <span className="capability-number">{capability.number}</span>
            <h3>{capability.title}</h3>
            <p>{capability.description}</p>
            <ul aria-label={`${capability.title} tools`}>
              {capability.tools.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
