"use client";

import { useEffect, useState } from "react";
import { FileDown, Github, Linkedin, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Work", href: "#projects" },
  { name: "Stack", href: "#skills" },
  { name: "About", href: "#about" },
  { name: "Track", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);

      const sections = [...navLinks.map((link) => link.href.replace("#", ""))];
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 140) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 py-4 transition-all duration-500">
      <div className="section-wrap">
        <div
          className={`flex items-center justify-between rounded-full px-5 py-3 transition-all duration-500 ${
            scrolled
              ? "glass-panel border-[rgba(121,230,255,0.14)]"
              : "bg-transparent"
          }`}
        >
          <a href="#home" className="font-display text-lg tracking-[0.28em] text-white">
            SAMEEN<span className="text-cyan">/LAB</span>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`rounded-full px-4 py-2 text-sm uppercase tracking-[0.18em] transition-all duration-300 ${
                    isActive
                      ? "bg-[rgba(121,230,255,0.12)] text-white"
                      : "text-[color:var(--muted)] hover:text-white"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="https://github.com/Sameen-Shaik"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[rgba(121,230,255,0.12)] p-2 text-[color:var(--muted)] transition-colors hover:text-cyan"
            >
              <Github size={16} />
            </a>
            <a
              href="https://www.linkedin.com/in/muhammad-sameen-shaik-b937b43a2/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[rgba(121,230,255,0.12)] p-2 text-[color:var(--muted)] transition-colors hover:text-cyan"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="/Resume%20-%20Sameen%20Shaik.pdf"
              download
              className="cta-secondary px-4 py-2 text-sm"
            >
              <FileDown size={16} />
              Resume
            </a>
          </div>

          <button
            className="text-white md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {isOpen && (
          <div className="glass-panel mt-3 rounded-[28px] p-4 md:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="rounded-2xl px-4 py-3 text-sm uppercase tracking-[0.18em] text-[color:var(--muted)] transition-colors hover:bg-[rgba(121,230,255,0.08)] hover:text-white"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
