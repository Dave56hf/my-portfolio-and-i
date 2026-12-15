import React from "react";
import portrait from "../../assets/portfolio/portrait.png";
import workspace from "../../assets/portfolio/workspace.png";

const specialties = ["✦  WEB DESIGN", "✦  MOBILE DESIGN", "✦  UI DESIGN", "✦  WEB DEVELOPMENT"];

function PhotoPrint({ image, alt, caption, className }) {
  return <figure className={`photo-print ${className}`}><span className="tape" aria-hidden="true" /><img src={image} alt={alt} /><figcaption className="mono">{caption}</figcaption></figure>;
}

export default function About() {
  return (
    <section className="about ruling ruled-about" id="about" aria-labelledby="about-title">
      <span className="section-label eyebrow-chip">01 / ABOUT</span>
      <PhotoPrint image={portrait} alt="David outside beside a mural" caption="01 / OUTSIDE" className="portrait-print" />
      <div className="about-copy">
        <p className="about-kicker hand">a little about me</p>
        <h2 className="about-title pixel" id="about-title">WHAT’S UP?</h2>
        <p className="about-description hand">I’m a UI/UX designer who cares about clean interfaces, strong visual systems, and meaningful user experiences. I focus on web, mobile, and visual design, and I sweat the small details so the final product feels simple to use.</p>
        <div className="specialties"><div className="specialty-row">{specialties.slice(0, 2).map((item) => <span className="specialty mono" key={item}>{item}</span>)}</div><div className="specialty-row">{specialties.slice(2).map((item) => <span className="specialty mono" key={item}>{item}</span>)}</div></div>
      </div>
      <PhotoPrint image={workspace} alt="Design workspace and monitor" caption="02 / WHERE I WORK" className="workspace-print" />
      <p className="margin-note hand">always a work in progress&nbsp; ↗</p>
    </section>
  );
}
