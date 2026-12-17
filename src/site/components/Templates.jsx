import React from "react";
import znox from "../../assets/portfolio/znox.png";
import forme from "../../assets/portfolio/forme.png";
import roam from "../../assets/portfolio/roam.png";
import { contact } from "../data.js";

const templates = [
  {
    slug: "znox",
    name: "ZNOX",
    category: "CRYPTO",
    summary: "A bold landing page for a crypto trading terminal.",
    image: znox,
    theme: "template-card-yellow",
  },
  {
    slug: "forme",
    name: "FORME",
    category: "E-COMMERCE",
    summary: "A calm, editorial storefront for luxury fashion.",
    image: forme,
    theme: "template-card-dark",
  },
  {
    slug: "roam",
    name: "ROAM",
    category: "TRAVEL",
    summary: "A slow-travel landing page built around discovery.",
    image: roam,
    theme: "template-card-blue",
  },
];

export default function Templates() {
  return (
    <section className="templates ruling ruled-templates" id="templates" aria-labelledby="templates-title">
      <span className="eyebrow-chip templates-label">04 / WEBSITE TEMPLATES</span>
      <div className="templates-heading">
        <h2 className="templates-title pixel" id="templates-title">SITES READY TO LAUNCH.</h2>
        <p className="templates-subtitle">Choose a starting point for your next big idea.</p>
      </div>
      <div className="template-grid">
        {templates.map((template) => {
          const subject = encodeURIComponent(`Template inquiry: ${template.name}`);
          return (
            <article className={`template-card ${template.theme}`} key={template.slug}>
              <a className="template-preview focus-ring" href={`/work/${template.slug}`} aria-label={`Preview the ${template.name} template`}>
                <img src={template.image} alt={`${template.name} website template preview`} />
              </a>
              <div className="template-card-meta mono">
                <span>{template.category}</span>
                <span>WEBSITE TEMPLATE</span>
              </div>
              <h3 className="template-name pixel">{template.name}</h3>
              <p className="template-summary">{template.summary}</p>
              <a className="template-cta mono focus-ring" href={`mailto:${contact.email}?subject=${subject}`}>
                ASK ABOUT THIS TEMPLATE&nbsp; ↗
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}
