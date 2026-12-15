import React, { useState } from "react";

const links = [
  { label: "Home", href: "/#top", id: "top" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Work", href: "/#work", id: "work" },
  { label: "Playground", href: "/#playground", id: "playground" },
];

export default function Header({ active = "top" }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="nav-row">
        <div className="nav-primary">
          <a className="nav-brand focus-ring" href="/#top">✳&nbsp; DAVID.</a>
          <nav className="nav-links" aria-label="Main navigation">
            {links.map((item) => <a className="nav-link focus-ring" href={item.href} key={item.id} aria-current={active === item.id ? "page" : undefined}>{item.label}</a>)}
          </nav>
        </div>
        <a className="nav-contact focus-ring" href="/#contact">CONTACT&nbsp; ↗</a>
        <button className="mobile-menu-button focus-ring" type="button" aria-expanded={open} aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen((value) => !value)}>{open ? "CLOSE −" : "MENU +"}</button>
      </div>
      {open && <nav className="mobile-menu" aria-label="Mobile navigation">
        {links.map((item) => <a href={item.href} key={item.id} onClick={() => setOpen(false)}>{item.label}</a>)}
        <a href="/#contact" onClick={() => setOpen(false)}>Contact ↗</a>
      </nav>}
    </header>
  );
}
