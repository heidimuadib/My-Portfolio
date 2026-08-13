"use client";

import { useScrollReveal } from "../hooks";

const PRINCIPLES = [
  {
    number: "01",
    title: "Understand the operation",
    copy: "Map the people, tools, handoffs, and edge cases before choosing a stack.",
  },
  {
    number: "02",
    title: "Build the smallest useful system",
    copy: "Ship a clear core flow first, then add automation where it creates measurable value.",
  },
  {
    number: "03",
    title: "Make it maintainable",
    copy: "Use dependable interfaces, sensible fallbacks, and documentation teams can own.",
  },
];

export default function About() {
  const ref = useScrollReveal();

  return (
    <section className="section approach-section" id="approach" ref={ref} aria-labelledby="approach-title">
      <div className="section-heading reveal">
        <p className="eyebrow">Approach</p>
        <h2 id="approach-title">Useful software starts with the workflow.</h2>
      </div>

      <div className="approach-grid">
        <div className="approach-intro reveal">
          <p className="lead">
            I work between product development and operations—building the interface
            people use and the automation working quietly behind it.
          </p>
          <p>
            My projects range from public-sector management tools and multi-role
            healthcare platforms to lead routing, CRM pipelines, and notification
            workflows. The common goal is simple: less friction, clearer ownership,
            and software that earns its place in the process.
          </p>
        </div>

        <ol className="principles reveal">
          {PRINCIPLES.map((principle) => (
            <li key={principle.number}>
              <span>{principle.number}</span>
              <div>
                <h3>{principle.title}</h3>
                <p>{principle.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
