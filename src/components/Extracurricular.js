import { Users } from "lucide-react";
import Section from "./Section";
import ImageSlot from "./ImageSlot";
import { activities, references } from "@/data/resume";

export default function Extracurricular() {
  return (
    <Section
      id="activities"
      tone="tint"
      title="Extra-Curricular"
      accent="Activities"
      subtitle="Life beyond engineering: teamwork, music, and student community."
    >
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        {activities.map((a) => (
          <div
            key={a.org}
            className="overflow-hidden rounded-2xl border border-surface-border bg-surface"
          >
            <ImageSlot src={a.image} alt={a.org} ratio="aspect-video" />
            <div className="p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-soft text-teal">
                <Users size={18} />
              </span>
              <h3 className="mt-4 font-display text-base font-semibold text-ink">{a.org}</h3>
              <p className="mt-1 text-xs font-medium text-ink-faint">
                {a.role} · {a.period}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-dim">{a.detail}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 border-t border-surface-border pt-10 text-center">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.25em] text-ink-faint">
          References available on request
        </p>
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-8 sm:grid-cols-2">
          {references.map((r) => (
            <div key={r.name} className="text-left">
              <p className="font-display text-base font-semibold text-ink">{r.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-ink-faint">{r.credentials}</p>
              <p className="text-xs text-ink-faint">{r.org}</p>
              <a
                href={`mailto:${r.email}`}
                className="mt-1 inline-block text-xs font-medium text-teal hover:text-teal-bright"
              >
                {r.email}
              </a>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
