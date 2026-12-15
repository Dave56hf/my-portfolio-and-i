import React from "react";
import "./site.css";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Work from "./components/Work.jsx";
import Process from "./components/Skills.jsx";
import Playground from "./components/Playground.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import CaseStudy from "./components/CaseStudy.jsx";

export default function Site() {
  const path = window.location.pathname.replace(/\/$/, "");
  const projectId = path.startsWith("/work/") ? path.split("/")[2] : null;

  if (["znox", "forme", "roam"].includes(projectId)) {
    return <CaseStudy projectId={projectId} />;
  }

  return (
    <div className="site" id="top">
      <Header />
      <main>
        <Hero />
        <About />
        <Work />
        <Process />
        <Playground />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
