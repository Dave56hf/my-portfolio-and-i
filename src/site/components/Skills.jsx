import React from "react";

const steps = [
  { title: "Find the friction", copy: "Talk to the people doing the work and follow the moments that slow them down." },
  { title: "Make it tangible", copy: "Sketch a few directions, then build just enough to try the trickiest part." },
  { title: "Refine in context", copy: "See what holds up with real tasks. Sweat the last details before shipping." },
];

export default function Process() {
  return (
    <section className="process" aria-labelledby="process-title">
      <span className="eyebrow-chip process-label">03 / HOW I WORK</span>
      <div className="process-heading">
        <h2 className="process-title pixel" id="process-title">GOOD QUESTIONS FIRST.</h2>
        <p className="process-aside hand">less guesswork, more trying things</p>
      </div>
      <div className="process-grid">
        {steps.map((step, index) => <article className="process-card" key={step.title}>
          <p className="process-number mono">0{index + 1}</p>
          <h3>{step.title}</h3>
          <p>{step.copy}</p>
        </article>)}
      </div>
    </section>
  );
}
