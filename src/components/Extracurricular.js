import { Users } from "lucide-react";
import Section from "./Section";
import ImageSlot from "./ImageSlot";
import { activities, references } from "@/data/resume";

export default function Extracurricular() {
  return (
    <Section
      id="activities"
      tone="dark"
      title="Extra-Curricular"
      accent="Activities"
      subtitle="Life beyond engineering: teamwork, music, and student community."
    >
      <div className="flex flex-wrap justify-center gap-5">
        {activities.map((a) => (
          <div
            key={a.org}
            className="w-full overflow-hidden rounded-2xl border border-surface-border bg-surface sm:w-[calc(50%-0.625rem)] lg:w-[calc(28%-0.835rem)]"
          >
            <ImageSlot src={a.image} alt={a.org} ratio="aspect-video" />
            <div className="p-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-soft text-teal">
                <Users size={15} />
              </span>
              <h3 className="mt-3 font-display text-sm font-semibold leading-snug text-ink">{a.org}</h3>
              <p className="mt-1 text-[11px] font-medium text-ink-faint">
                {a.role} · {a.period}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ink-dim">{a.detail}</p>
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
