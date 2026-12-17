import React from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./site.css";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Work from "./components/Work.jsx";
import Process from "./components/Skills.jsx";
import Templates from "./components/Templates.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import CaseStudy from "./components/CaseStudy.jsx";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Site() {
  const siteRef = React.useRef(null);
  const path = window.location.pathname.replace(/\/$/, "");
  const projectId = path.startsWith("/work/") ? path.split("/")[2] : null;

  useGSAP(() => {
    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const hero = gsap.timeline({ defaults: { ease: "power2.out" } });
      hero
        .from(".hero-intro", { autoAlpha: 0, y: 16, duration: 0.45 })
        .from(".name-plate", { autoAlpha: 0, scale: 0.96, duration: 0.55 }, "-=0.18")
        .from(".availability, .hero-statement, .hero-actions", {
          autoAlpha: 0,
          y: 14,
          duration: 0.4,
          stagger: 0.1,
        }, "-=0.16")
        .from(".hero-sticker", { autoAlpha: 0, duration: 0.35, stagger: 0.06 }, "-=0.22");

      const revealGroups = [
        [".about-copy"], [".photo-print"],
        [".work-heading"], [".project-feature"], [".project-card"],
        [".process-heading"], [".process-card"],
        [".templates-heading"], [".template-card"],
        [".contact-center"],
      ];

      revealGroups.forEach(([selector]) => {
        const elements = siteRef.current?.querySelectorAll(selector);
        if (!elements?.length) return;
        gsap.from(elements, {
          autoAlpha: 0,
          y: 22,
          duration: 0.65,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: elements[0],
            start: "top 88%",
            once: true,
          },
        });
      });
    });

    return () => motion.revert();
  }, { scope: siteRef });

  if (["znox", "forme", "roam"].includes(projectId)) {
    return <CaseStudy projectId={projectId} />;
  }

  return (
    <div className="site" id="top" ref={siteRef}>
      <Header />
      <main>
        <Hero />
        <About />
        <Work />
        <Process />
        <Templates />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
