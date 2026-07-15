"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import Section from "./Section";
import ImageSlot from "./ImageSlot";
import { projects } from "@/data/resume";

export default function Projects() {
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateArrows = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 8);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);

    // figure out which card is most centered in view
    const trackRect = el.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;
    let closest = 0;
    let closestDist = Infinity;
    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const cardCenter = rect.left + rect.width / 2;
      const dist = Math.abs(cardCenter - trackCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closest = i;
      }
    });
    setActiveIndex(closest);
  };

  useEffect(() => {
    updateArrows();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => {
      el.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, []);

  const scrollByCard = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: "smooth" });
  };

  const scrollToIndex = (i) => {
    const card = cardRefs.current[i];
    const el = trackRef.current;
    if (!card || !el) return;
    el.scrollTo({
      left: card.offsetLeft - (el.clientWidth - card.clientWidth) / 2,
      behavior: "smooth",
    });
  };

  return (
    <Section
      id="projects"
      tone="dark"
      title="Featured"
      accent="Projects"
      subtitle="A showcase of engineering work spanning firmware, IoT platforms, machine learning, and analog circuitry."
    >
      <div className="relative">
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((p, i) => (
            <article
              key={p.name}
              ref={(el) => (cardRefs.current[i] = el)}
              className="w-[85%] flex-none snap-start overflow-hidden rounded-2xl border border-surface-border bg-surface-card transition-transform hover:-translate-y-1 sm:w-[55%] lg:w-[calc(33.333%-1.1rem)]"
            >
              <div className="relative">
                <ImageSlot src={p.image} alt={p.name} ratio="aspect-video" />
                <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-teal backdrop-blur">
                  {p.tag}
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-display text-lg font-semibold leading-snug text-ink">
                  {p.name}
                </h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-ink-faint">
                  {p.period}
                </p>

                <ul className="mt-4 space-y-2">
                  {p.points.slice(0, 3).map((pt, idx) => (
                    <li key={idx} className="flex gap-2.5 text-sm leading-relaxed text-ink-dim">
                      <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-teal" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={p.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-teal transition-colors hover:text-teal-bright"
                >
                  View repository <ExternalLink size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>

        <button
          type="button"
          aria-label="Previous projects"
          onClick={() => scrollByCard(-1)}
          disabled={!canLeft}
          className="absolute left-0 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-surface-border bg-surface p-3 text-ink shadow-md transition-opacity disabled:opacity-0 sm:flex"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          type="button"
          aria-label="Next projects"
          onClick={() => scrollByCard(1)}
          disabled={!canRight}
          className="absolute right-0 top-1/2 hidden -translate-y-1/2 translate-x-1/2 items-center justify-center rounded-full border border-surface-border bg-surface p-3 text-ink shadow-md transition-opacity disabled:opacity-0 sm:flex"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="mt-2 flex justify-center gap-2 sm:hidden">
        <button
          type="button"
          aria-label="Previous projects"
          onClick={() => scrollByCard(-1)}
          disabled={!canLeft}
          className="flex items-center justify-center rounded-full border border-surface-border bg-surface p-2.5 text-ink disabled:opacity-30"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          aria-label="Next projects"
          onClick={() => scrollByCard(1)}
          disabled={!canRight}
          className="flex items-center justify-center rounded-full border border-surface-border bg-surface p-2.5 text-ink disabled:opacity-30"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Dot indicators */}
      <div className="mt-6 flex items-center justify-center gap-2">
        {projects.map((p, i) => (
          <button
            key={p.name}
            type="button"
            aria-label={`Go to ${p.name}`}
            onClick={() => scrollToIndex(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              activeIndex === i ? "w-6 bg-teal" : "w-2 bg-surface-border hover:bg-teal/40"
            }`}
          />
        ))}
      </div>
    </Section>
  );
}