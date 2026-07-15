import { Code2, Wrench, Cpu, Globe2 } from "lucide-react";
import Section from "./Section";
import { skills } from "@/data/resume";

const iconFor = {
  Languages: Globe2,
  Fields: Cpu,
  Programming: Code2,
  Frameworks: Wrench,
  Software: Wrench,
};

export default function Skills() {
  return (
    <Section id="skills" tone="tint" title="Skills &" accent="Expertise">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {skills.map((row) => {
          const Icon = iconFor[row.label] || Code2;
          const items = row.value.split(",").map((s) => s.trim());
          return (
            <div key={row.label} className="rounded-2xl border border-surface-border bg-surface p-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-soft text-teal">
                  <Icon size={20} />
                </span>
                <h3 className="font-display text-lg font-semibold text-ink">{row.label}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-surface-border bg-surface-card2 px-3.5 py-1.5 text-xs font-medium text-ink-dim"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
