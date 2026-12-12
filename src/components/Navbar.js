import React, { useState } from "react";
import "./Navbar.css";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" }
];

export default function Navbar() {
  const [activeLink, setActiveLink] = useState("#home");

  function navigateTo(href) {
    setActiveLink(href);
  }

  return (
    <header className="site-header">
      <div className="nav-group">
        <nav className="main-nav" aria-label="Main navigation">
          <div className="nav-links">
            {links.map(function (link) {
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={"nav-link" + (activeLink === link.href ? " is-active" : "")}
                  onClick={() => navigateTo(link.href)}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </nav>
      </div>
    </header>
  );
}
