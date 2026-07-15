import { Trophy } from "lucide-react";
import Section from "./Section";
import ImageSlot from "./ImageSlot";
import { awards } from "@/data/resume";

export default function Awards() {
  return (
    <Section id="awards" tone="dark" title="Awards &" accent="Recognition">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        {awards.map((a) => (
          <div
            key={a.title}
            className="overflow-hidden rounded-2xl border border-surface-border bg-surface-card"
          >
            <ImageSlot src={a.image} alt={a.title} ratio="aspect-video" />
            <div className="flex gap-4 p-6">
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-teal-soft text-teal">
                <Trophy size={18} />
              </span>
              <div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-display text-base font-semibold text-ink">{a.title}</h3>
                  <span className="text-xs font-medium text-ink-faint">{a.period}</span>
                </div>
                <p className="mt-0.5 text-xs text-teal-bright">{a.subtitle}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-dim">{a.detail}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
