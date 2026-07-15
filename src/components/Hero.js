"use client";

import { ArrowDown, ArrowRight, Mail, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { profile, summary } from "@/data/resume";
import AvatarVisual from "./AvatarVisual";

export default function Hero() {
  return (
    <header id="hero" className="tone-dark relative overflow-hidden bg-surface pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 px-6 md:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        <div>
          <p className="font-display text-xl text-teal sm:text-2xl">Hello, I&apos;m</p>
          <h1 className="mt-2 font-display text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl md:text-6xl">
            {profile.name}
          </h1>

          <span className="mt-3 inline-block rounded-full border border-teal/30 bg-teal-soft px-4 py-1.5 text-sm font-medium text-teal-bright">
            {profile.role}
          </span>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-dim sm:text-lg">
            {profile.tagline}
          </p>

          <div className="mt-8 rounded-2xl border border-surface-border bg-surface-card p-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink-faint">
              Areas of Interest
            </p>
            <div className="flex flex-wrap gap-2.5">
              {summary.interests.slice(0, 4).map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-teal/30 bg-teal-soft px-4 py-1.5 text-sm text-teal-bright"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-teal px-6 py-3 text-sm font-semibold text-surface transition-transform hover:-translate-y-0.5"
            >
              Explore My Work <ArrowRight size={16} />
            </a>

            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 rounded-full border border-surface-border px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-teal/50 hover:text-teal"
            >
              Download CV <Download size={16} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-surface-border px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-teal/50 hover:text-teal"
            >
              Get In Touch <Mail size={16} />
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-surface-border text-ink-dim transition-colors hover:border-teal/50 hover:text-teal"
            >
              <GithubIcon size={17} />
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-surface-border text-ink-dim transition-colors hover:border-teal/50 hover:text-teal"
            >
              <LinkedinIcon size={17} />
            </a>

            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-surface-border text-ink-dim transition-colors hover:border-teal/50 hover:text-teal"
            >
              <Mail size={17} />
            </a>
          </div>
        </div>

        <AvatarVisual />
      </div>

      <div className="mt-16 flex justify-center">
        <a href="#about" aria-label="Scroll to About" className="text-ink-faint">
          <ArrowDown size={20} className="animate-bounce" />
        </a>
      </div>
    </header>
  );
}