"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { profile } from "@/data/resume";
import { Download } from "lucide-react";

const links = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [activeId, setActiveId] = useState("hero");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = links.map((l) => document.getElementById(l.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((s) => io.observe(s));

    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`tone-dark fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "bg-surface/90 backdrop-blur-md border-b border-surface-border"
          : "bg-surface/60 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#hero" className="font-display text-lg font-semibold text-teal sm:text-xl">
          {profile.name}
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.slice(1).map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`text-sm font-medium transition-colors ${
                  activeId === l.id ? "text-teal" : "text-ink-dim hover:text-ink"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-full border border-teal/60 px-5 py-2 text-sm font-medium text-teal transition-colors hover:bg-teal hover:text-surface md:inline-block"
        >
          Get In Touch
        </a>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className="text-ink md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        
      </nav>

      {open && (
        <ul className="flex flex-col gap-1 border-t border-surface-border bg-surface px-6 py-4 md:hidden">
          {links.slice(1).map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className={`block rounded-md px-2 py-2.5 text-sm font-medium ${
                  activeId === l.id ? "text-teal" : "text-ink-dim"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
