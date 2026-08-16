"use client";

import Image from "next/image";
import { useState } from "react";
import { useScrollReveal } from "../hooks";

const PROJECTS = [
  {
    image: "/images/wealthtrack-brand.png",
    imageAlt: "WealthTrack personal expense tracker app icon",
    category: "Product",
    eyebrow: "Mobile finance product",
    title: "WealthTrack",
    description: "A Philippine peso expense tracker for budgets, categories, reports, and shared household spending across Android and iOS.",
    detail: "React Native + Express · PostgreSQL-backed API",
    tools: ["React Native", "Node.js", "Prisma", "PostgreSQL"],
  },
  {
    image: "/images/project-gsy.png",
    imageAlt: "GSY Pharma healthcare platform landing page",
    category: "Product",
    eyebrow: "Healthcare platform",
    title: "GSY Pharma",
    description: "A multi-tenant healthcare ecosystem connecting patient, doctor, staff, and super-admin experiences with POS and inventory operations.",
    detail: "Web + mobile · Multi-role access",
    tools: ["React", "Node.js", "PostgreSQL", "WebRTC"],
    liveLink: "https://www.gsypharma.online",
  },
  {
    image: "/images/project-automation.png",
    imageAlt: "Apex Premium Roofing website interface",
    category: "Automation",
    eyebrow: "Lead operations",
    title: "Apex Premium Roofing",
    description: "A ten-stage GoHighLevel pipeline that moves web leads through regional routing, follow-ups, quotes, kickoff, and warranty scheduling.",
    detail: "10-stage pipeline · Instant routing",
    tools: ["GoHighLevel", "Webhooks", "React"],
    liveLink: "https://apex-premium-roofing.vercel.app/",
  },
  {
    image: "/images/project-ai-dashboard.png",
    imageAlt: "Waterworks management dashboard",
    category: "Product",
    eyebrow: "Public-sector system",
    title: "Waterworks Management",
    description: "A browser-based system for the Calape LGU covering meter readings, customer records, billing, permissions, and live data updates.",
    detail: "6,000+ consumers · Role-based access",
    tools: ["JavaScript", "AJAX", "MySQL"],
    liveLink: "https://waterworks.calapebohol.com",
  },
  {
    image: "/images/sparky.png",
    imageAlt: "Sparky electrical services website",
    category: "Automation",
    eyebrow: "CRM automation",
    title: "Sparky Electrical",
    description: "A GoHighLevel workflow that captures incoming leads, maps urgency, creates opportunities, sends SMS responses, and alerts the team in Slack.",
    detail: "Lead capture · Custom team alerts",
    tools: ["GoHighLevel", "Slack API", "Webhooks"],
    liveLink: "https://sparky-au.vercel.app/",
  },
  {
    image: "/images/project-plumber.png",
    imageAlt: "Emergency Plumber Australia website",
    category: "Automation",
    eyebrow: "Lead triage",
    title: "Emergency Plumber AU",
    description: "A dual-path intake flow that separates urgent and non-urgent requests, updates the CRM pipeline, and escalates emergencies to staff.",
    detail: "Conditional routing · Slack escalation",
    tools: ["GoHighLevel", "Slack API", "Webhooks"],
    liveLink: "https://emergency-plumber-au.vercel.app/",
  },
  {
    image: "/images/portfolio-contact-automation.png",
    imageAlt: "n8n contact workflow displayed on a laptop",
    category: "Automation",
    eyebrow: "Multi-channel workflow",
    title: "Portfolio Contact Flow",
    description: "An n8n workflow that records each inquiry in Airtable, sends an email acknowledgement, and delivers a structured Telegram alert.",
    detail: "One trigger · Three coordinated channels",
    tools: ["n8n", "Airtable", "Gmail", "Telegram"],
  },
  {
    image: "/images/project-fullstack.png",
    imageAlt: "Human resources management dashboard",
    category: "Product",
    eyebrow: "Operations platform",
    title: "HR Management System",
    description: "A centralized system for employee records, attendance, personnel data, authentication, and role-specific dashboards.",
    detail: "LGU deployment · Centralized records",
    tools: ["JavaScript", "MySQL", "HTML/CSS"],
    liveLink: "https://hr.calapebohol.com/",
  },
];

const FILTERS = ["All", "Product", "Automation"];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const ref = useScrollReveal(filter);
  const visibleProjects = PROJECTS.filter((project) => filter === "All" || project.category === filter);

  return (
    <section className="section work-section" id="work" ref={ref} aria-labelledby="work-title">
      <div className="section-heading section-heading-split reveal">
        <div>
          <p className="eyebrow">Selected work</p>
          <h2 id="work-title">Systems made for real operations.</h2>
        </div>
        <p>
          A selection of product and automation work across healthcare, local government,
          field services, and internal operations.
        </p>
      </div>

      <div className="project-toolbar reveal" aria-label="Filter projects">
        <div className="filter-group" role="group" aria-label="Project categories">
          {FILTERS.map((item) => (
            <button
              type="button"
              key={item}
              className={filter === item ? "is-active" : ""}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item === "All" ? "All work" : item}
            </button>
          ))}
        </div>
        <span>{visibleProjects.length.toString().padStart(2, "0")} projects</span>
      </div>

      <div
        className={`project-grid${filter !== "All" ? ` is-filtered count-${visibleProjects.length}` : ""}`}
        key={filter}
      >
        {visibleProjects.map((project, index) => (
          <article
            className={`project-card reveal${filter === "All" && index === 0 ? " is-featured" : ""}`}
            style={{ "--reveal-delay": `${Math.min(index * 70, 350)}ms` }}
            key={project.title}
          >
            <div className="project-image-wrap">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                priority={filter === "All" && index === 0}
                sizes={filter === "All" && index === 0 ? "(max-width: 900px) 100vw, 58vw" : "(max-width: 700px) 100vw, 50vw"}
              />
            </div>
            <div className="project-content">
              <div className="project-meta">
                <span>{project.eyebrow}</span>
                <span>{(index + 1).toString().padStart(2, "0")}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p className="project-detail">{project.detail}</p>
              <ul className="project-tools" aria-label={`${project.title} technologies`}>
                {project.tools.map((tool) => <li key={tool}>{tool}</li>)}
              </ul>
              {project.liveLink && (
                <a className="project-link" href={project.liveLink} target="_blank" rel="noreferrer">
                  Visit live project <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
