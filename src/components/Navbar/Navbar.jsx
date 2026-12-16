import { useState } from "react";
import { profile } from "../../data/portfolio";
import { openAndDownload } from "../../utils/openAndDownload";
import "./Navbar.css";

const links = ["About", "Skills", "Experience", "Projects", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const handleResume = (e) => {
    e.preventDefault();
    setOpen(false);
    openAndDownload(profile.resume, "Jubairiyath_Misriya_Resume.pdf");
  };

  return (
    <header className="nav">
      <a href="#home" className="nav-logo" aria-label="Home">
        <span>J</span>{profile.short.slice(1)}
      </a>
      <button className="nav-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
        {open ? "Close" : "Menu"}
      </button>
      <ul className={`nav-links ${open ? "open" : ""}`}>
        {links.map((l) => (
          <li key={l}><a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>{l}</a></li>
        ))}
        <li><a className="nav-cta" href={profile.resume} onClick={handleResume}>Resume</a></li>
      </ul>
    </header>
  );
}