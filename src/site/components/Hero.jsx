import React from "react";

export default function Hero() {
  return (
    <section className="hero ruling ruled-hero" aria-labelledby="hero-title">
      <div className="hero-meta mono"><span>UI/UX DESIGN PORTFOLIO&nbsp; /&nbsp; VOL. 01</span><span>WEB&nbsp; /&nbsp; MOBILE&nbsp; ·&nbsp; 2026</span></div>
      <div className="hero-stack">
        <p className="hero-intro hand">hi, my name is</p>
        <div className="name-plate-wrap"><div className="name-plate"><h1 id="hero-title" className="pixel">DAVID</h1></div></div>
        <div className="availability mono"><span className="availability-dot" />OPEN TO NEW WORK</div>
        <p className="hero-statement"><span>I design interfaces that</span><span>feel clean and clear.</span></p>
        <div className="hero-actions mono"><a className="button button-dark focus-ring" href="#work">EXPLORE WORK&nbsp; ↘</a><a className="button button-light focus-ring" href="#contact">SAY HELLO&nbsp; ↗</a></div>
      </div>
      <span className="hero-sticker sticker-things mono">MAKE THINGS</span>
      <span className="hero-sticker sticker-details mono">SWEAT THE DETAILS</span>
      <span className="hero-sticker sticker-designer mono">UI/UX DESIGNER</span>
      <span className="hero-sticker sticker-web mono">WEB DESIGN</span>
      <span className="hero-sticker sticker-spark sticker-spark-one mono" aria-hidden="true">✦</span>
      <span className="hero-sticker sticker-spark sticker-spark-two mono" aria-hidden="true">✳</span>
      <div className="hero-index mono"><span>↓&nbsp; SCROLL TO EXPLORE</span><span>01 / INDEX</span></div>
    </section>
  );
}
