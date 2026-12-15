import React from "react";
import znox from "../../assets/portfolio/znox.png";
import forme from "../../assets/portfolio/forme.png";
import roam from "../../assets/portfolio/roam.png";

const projects = [
  { number: "01", category: "CRYPTO", name: "ZNOX", summary: "A bold landing page for a crypto trading terminal.", href: "/work/znox", image: znox, className: "project-feature" },
  { number: "02", category: "E-COMMERCE", name: "FORME", summary: "The art of less, shaped into a calm luxury fashion store.", href: "/work/forme", image: forme, className: "project-card project-card-forme" },
  { number: "03", category: "TRAVEL", name: "ROAM", summary: "A landing page that makes slow travel feel worth the wait.", href: "/work/roam", image: roam, className: "project-card project-card-roam" },
];

function ProjectCard({ project, featured = false }) {
  return (
    <article className={project.className}>
      {featured ? <div className="feature-info">
        <span className="project-kind mono">{project.number}&nbsp; / &nbsp;{project.category}</span>
        <h3 className="project-name">{project.name}</h3>
        <p className="project-description">{project.summary}</p>
        <a className="small-action mono focus-ring" href={project.href}>VIEW CASE STUDY&nbsp; ↗</a>
      </div> : <>
        <img className="project-card-art" src={project.image} alt={`${project.name} project artwork`} />
        <div className="project-card-top">
          <span className="project-kind mono">{project.number}&nbsp; / &nbsp;{project.category}</span>
          <a className="small-action mono focus-ring" href={project.href}>VIEW CASE STUDY&nbsp; ↗</a>
        </div>
        <h3 className="project-card-title">{project.name}</h3>
        <p className="project-card-copy">{project.summary}</p>
      </>}
      {featured && <div className="feature-art"><img src={project.image} alt={`${project.name} project artwork`} /></div>}
    </article>
  );
}

export default function Work() {
  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <span className="eyebrow-chip" style={{ background: "var(--green)" }}>02 / SELECTED WORK</span>
      <div className="work-heading">
        <h2 className="work-title pixel" id="work-title">FEATURED WORKS</h2>
        <p className="work-aside hand">three recent projects&nbsp; ↴</p>
      </div>
      <ProjectCard project={projects[0]} featured />
      <div className="project-grid">{projects.slice(1).map((project) => <ProjectCard key={project.name} project={project} />)}</div>
    </section>
  );
}
