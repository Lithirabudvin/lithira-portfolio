"use client";

import { useState } from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import Section from "./Section";
import { experience, education } from "@/data/resume";

const tabs = [
  { id: "work", label: "Professional Experience" },
  { id: "school", label: "Academic Path" },
];

export default function ExperienceEducation() {
  const [tab, setTab] = useState("work");

  return (
    <Section id="experience" tone="dark" title="Experience &" accent="Education">
      <div className="mb-12 flex justify-center">
        <div className="inline-flex rounded-full border border-surface-border bg-surface-card p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
                tab === t.id ? "bg-teal text-surface" : "text-ink-dim hover:text-ink"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === "work" && (
        <div className="relative mx-auto max-w-3xl border-l border-surface-border pl-8">
          {experience.map((job) => (
            <div key={job.company} className="relative mb-10 last:mb-0">
              <span className="absolute -left-[2.55rem] flex h-8 w-8 items-center justify-center rounded-full border border-teal/40 bg-surface-card text-teal">
                <Briefcase size={15} />
              </span>
              <div className="rounded-2xl border border-surface-border bg-surface-card p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-ink">{job.company}</h3>
                  <span className="rounded-full border border-surface-border px-3 py-1 text-xs text-ink-faint">
                    {job.period}
                  </span>
                </div>
                <p className="mt-1 text-sm italic text-teal-bright">
                  {job.role} — {job.location}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {job.points.map((p, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink-dim">
                      <span className="mt-2 h-1 w-1 flex-none rounded-full bg-teal" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "school" && (
        <div className="relative mx-auto max-w-3xl border-l border-surface-border pl-8">
          {education.map((e) => (
            <div key={e.school} className="relative mb-10 last:mb-0">
              <span className="absolute -left-[2.55rem] flex h-8 w-8 items-center justify-center rounded-full border border-teal/40 bg-surface-card text-teal">
                <GraduationCap size={15} />
              </span>
              <div className="rounded-2xl border border-surface-border bg-surface-card p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-ink">{e.school}</h3>
                  <span className="rounded-full border border-surface-border px-3 py-1 text-xs text-ink-faint">
                    {e.period}
                  </span>
                </div>
                <p className="mt-1 text-sm italic text-teal-bright">{e.location}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-dim">{e.detail}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </Section>
  );
}
