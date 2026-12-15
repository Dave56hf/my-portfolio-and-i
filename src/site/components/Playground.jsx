import React from "react";
import creativeDave from "../../assets/portfolio/creative-dave.png";
import voiceAssistant from "../../assets/portfolio/voice-assistant.png";
import saasLanding from "../../assets/portfolio/saas-landing.png";

const shots = [
  { name: "Creative Dave", kind: "MOTION", image: creativeDave, className: "gallery-one" },
  { name: "Voice Assistant", kind: "MOBILE UI", image: voiceAssistant, className: "gallery-two" },
  { name: "SaaS Landing", kind: "DARK UI", image: saasLanding, className: "gallery-three" },
];

export default function Playground() {
  return (
    <section className="playground ruling ruled-playground" id="playground" aria-labelledby="playground-title">
      <span className="eyebrow-chip playground-label">04 / PLAYGROUND</span>
      <div className="playground-heading">
        <h2 className="playground-title pixel" id="playground-title">JUST FOR FUN</h2>
        <p className="playground-subtitle">A few more shots from my Dribbble feed.</p>
      </div>
      {shots.map((shot) => <figure className={`gallery-print ${shot.className}`} key={shot.name}>
        <span className="gallery-tape" aria-hidden="true" />
        <img src={shot.image} alt={`${shot.name} design`} />
        <figcaption className="gallery-caption"><strong>{shot.name}</strong><span className="mono">{shot.kind}</span></figcaption>
      </figure>)}
      <a className="playground-note hand" href="https://dribbble.com/daveyhy" target="_blank" rel="noreferrer noopener">see more on Dribbble&nbsp; ↗</a>
    </section>
  );
}
