import { Trophy } from "lucide-react";
import Section from "./Section";
import ImageSlot from "./ImageSlot";
import { awards } from "@/data/resume";

export default function Awards() {
  return (
    <Section id="awards" tone="dark" title="Awards &" accent="Recognition">
      <div className="flex flex-wrap justify-center gap-5">
        {awards.map((a) => (
          <div
            key={a.title}
            className="w-full overflow-hidden rounded-2xl border border-surface-border bg-surface-card sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.835rem)]"
          >
            <ImageSlot src={a.image} alt={a.title} ratio="aspect-video"/>
            <div className="flex gap-3.4 p-5">
              <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-teal-soft text-teal">
                <Trophy size={16} />
              </span>
              <div>
                <h3 className="font-display text-sm font-semibold leading-snug text-ink">{a.title}</h3>
                <span className="text-[11px] font-medium text-ink-faint">{a.period}</span>
                <p className="mt-0.5 text-[11px] text-teal-bright">{a.subtitle}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-dim">{a.detail}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
