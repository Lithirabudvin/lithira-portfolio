"use client";

import { useEffect, useRef } from "react";

export default function Section({ id, eyebrow, title, accent, subtitle, tone = "light", children, className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) el.classList.add("is-visible");
        });
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toneClass =
    tone === "dark" ? "tone-dark bg-surface" : tone === "tint" ? "bg-surface-card" : "bg-surface";

  return (
    <section id={id} className={`relative scroll-mt-20 py-20 md:py-28 ${toneClass} ${className}`}>
      <div ref={ref} className="reveal mx-auto w-full max-w-6xl px-6 md:px-10">
        {(eyebrow || title) && (
          <div className="mb-14 text-center">
            {eyebrow && (
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-teal">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl md:text-[2.75rem]">
                {title} {accent && <span className="text-teal">{accent}</span>}
              </h2>
            )}
            {subtitle && (
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-ink-dim sm:text-base">
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
