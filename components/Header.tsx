"use client";
import { useEffect, useState } from "react";
import { Brand } from "./ui";

const LINKS = [["thesis","Thesis"],["operations","Operations"],["structure","Structure"],["governance","Governance"],["transparency","Transparency"],["faq","FAQ"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header id="top" className={scrolled ? "scrolled" : ""}>
      <div className="wrap nav">
        <Brand />
        <nav className={`links${open ? " open" : ""}`}>
          {LINKS.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a href="#contact" className="btn btn-ghost">Investor Access</a>
        <button className="burger" aria-label="Menu" onClick={() => setOpen((o) => !o)}>☰</button>
      </div>
    </header>
  );
}
