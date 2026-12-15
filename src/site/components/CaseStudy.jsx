import React from "react";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";
import { caseStudies } from "./caseStudyData.js";

export default function CaseStudy({ projectId }) {
  const project = caseStudies[projectId];
  const nextProject = caseStudies[project.next];

  return (
    <div className="site case-page" id="top">
      <Header active="work" />
      <main>
        <section className="case-intro" aria-labelledby="case-title">
          <div className="ruling-layer" aria-hidden="true" />
          <div className="case-index mono">
            <span className="eyebrow-chip" style={{ background: project.accent }}>WORK / {project.number} / {project.category}</span>
            <span>CASE STUDY&nbsp; /&nbsp; DESIGN PROJECT</span>
          </div>
          <div className="case-title-row">
            <div className="case-title-block">
              <h1 id="case-title" className="case-title pixel">{project.name}</h1>
              <p className="case-subtitle">{project.summary}</p>
            </div>
            <div className="case-facts mono">
              <div className="case-fact" style={{ background: project.light }}><span>ROLE</span><span>UI/UX DESIGN</span></div>
              <div className="case-fact" style={{ background: project.light }}><span>FORMAT</span><span>WEBSITE</span></div>
              <div className="case-fact" style={{ background: project.light }}><span>FOCUS</span><span>{project.focus}</span></div>
            </div>
          </div>
          <div className="case-artwork"><img src={project.image} alt={`${project.name} landing page design`} /></div>
          <div className="case-caption mono"><span>FIG. 01&nbsp; /&nbsp; {project.figure}</span><span>{project.name}&nbsp; /&nbsp; DAVID</span></div>
        </section>

        <section className="case-story" aria-label={`${project.name} design story`}>
          <span className="eyebrow-chip" style={{ background: project.accent }}>01&nbsp; /&nbsp; THE CHALLENGE</span>
          <h2 className="case-story-heading">{project.challenge}</h2>
          <div className="case-problem-row">
            <div className="case-problem"><h3 className="mono">THE PROBLEM</h3><p>{project.problem}</p></div>
            <div className="case-problem"><h3 className="mono">THE DIRECTION</h3><p>{project.direction}</p></div>
          </div>
          <div className="case-divider" />
          <span className="eyebrow-chip" style={{ background: project.accent }}>02&nbsp; /&nbsp; THE DESIGN</span>
          <div className="case-decisions">
            {project.decisions.map(([title, copy], index) => <article className="case-decision" style={{ background: project.light }} key={title}>
              <span className="mono">0{index + 1} /</span><h3>{title}</h3><p>{copy}</p>
            </article>)}
          </div>
          <div className="case-takeaway-panel">
            <div className="case-takeaway"><h3 className="mono">03&nbsp; /&nbsp; TAKEAWAY</h3><p className="hand">{project.takeaway}</p></div>
            <div className="case-question"><h3 className="mono">WHAT I’D TEST NEXT</h3><p>{project.question}</p></div>
          </div>
        </section>

        <section className={`case-footer ${project.footer}`}>
          <div className="case-nav mono"><a className="focus-ring" href="/#work">←&nbsp; ALL WORK</a><a className="focus-ring" href={`/work/${project.next}`}>NEXT CASE STUDY&nbsp; ↗</a></div>
          <a className="next-case pixel focus-ring" href={`/work/${project.next}`}><span>{nextProject.name}</span><span>↗</span></a>
          <div className="case-end-rule" />
          <div className="case-credits mono"><span>DAVID.&nbsp; /&nbsp; UI/UX DESIGN</span><span>PORTFOLIO&nbsp; /&nbsp; VOL. 01</span></div>
        </section>
      </main>
    </div>
  );
}
