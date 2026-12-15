import React from "react";
import smiley from "../../assets/portfolio/smiley-sticker.svg";

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <span className="eyebrow-chip contact-label">05 / CONTACT</span>
      <span className="contact-index mono">END OF VOL. 01</span>
      <div className="contact-center">
        <img className="smiley" src={smiley} alt="Smiling face sticker" />
        <h2 className="contact-title pixel" id="contact-title">LET’S TALK.</h2>
        <p className="contact-copy">Have a project, a tricky problem, or just a good question?</p>
        <div className="contact-actions">
          <a className="contact-link mono focus-ring" href="https://cal.com/david-west-rbjo9t/15min" target="_blank" rel="noreferrer noopener">BOOK A 15-MIN CALL&nbsp; ↗</a>
          <a className="contact-link contact-link-secondary mono focus-ring" href="https://dribbble.com/daveyhy" target="_blank" rel="noreferrer noopener">DRIBBBLE.COM/DAVEYHY&nbsp; ↗</a>
        </div>
        <p className="contact-script hand">open to new work and good conversations</p>
      </div>
    </section>
  );
}
