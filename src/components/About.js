import { BookOpen, GraduationCap, Trophy, Layers } from "lucide-react";
import Section from "./Section";
import { summary, awards } from "@/data/resume";

const championCount = awards.filter((a) => a.title.toLowerCase().includes("champion")).length;

export default function About() {
  return (
    <Section
      id="about"
      tone="light"
      title="About"
      accent="Me"
      subtitle={summary.text}
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-surface-border bg-surface-card p-7">
          <div className="mb-4 flex items-center gap-2.5 text-ink">
            <BookOpen size={20} className="text-teal" />
            <h3 className="font-display text-xl font-semibold">My Journey</h3>
          </div>
          <p className="text-sm leading-relaxed text-ink-dim sm:text-base">
            I&apos;m currently pursuing my B.Sc. Engineering (Hons.) in Electronic and
            Telecommunication Engineering at the University of Moratuwa, and I work daily as an
            industrial trainee building firmware, cloud services, and mobile apps for real IoT
            products — not just prototypes on a breadboard.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink-dim sm:text-base">
            My focus is on shipping the whole stack: sensors and microcontroller firmware, the
            cloud backend that collects their data, and the mobile app someone actually opens to
            see it — grounded in solid embedded engineering fundamentals.
          </p>
        </div>

        <div className="rounded-2xl border border-teal/25 bg-gradient-to-br from-teal-soft to-transparent p-7">
          <div className="mb-4 flex items-center gap-2.5">
            <GraduationCap size={20} className="text-teal" />
            <h3 className="font-display text-xl font-semibold text-ink">Academic Standing</h3>
          </div>
          <p className="font-display text-5xl font-bold text-teal">3.53<span className="text-2xl text-ink-faint">/4.0</span></p>
          <p className="mt-1 text-sm font-medium uppercase tracking-wide text-ink-faint">
            Current GPA
          </p>
          <p className="mt-5 text-sm leading-relaxed text-ink-dim">
            B.Sc. Engineering (Hons.) in Electronic &amp; Telecommunication Engineering,
            University of Moratuwa.
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
        <div className="rounded-2xl border border-surface-border bg-surface-card p-6">
          <Trophy size={20} className="text-teal" />
          <h4 className="mt-4 font-display text-lg font-semibold text-ink">Competition Record</h4>
          <p className="mt-2 text-sm leading-relaxed text-ink-dim">
            {championCount}× national IoT / innovation competition champion, plus a runner-up finish.
          </p>
        </div>
        <div className="rounded-2xl border border-surface-border bg-surface-card p-6">
          <Layers size={20} className="text-teal" />
          <h4 className="mt-4 font-display text-lg font-semibold text-ink">Full-Stack IoT</h4>
          <p className="mt-2 text-sm leading-relaxed text-ink-dim">
            Comfortable across firmware, cloud, and mobile — I take a product from schematic to
            app store.
          </p>
        </div>
        <div className="rounded-2xl border border-surface-border bg-surface-card p-6">
          <GraduationCap size={20} className="text-teal" />
          <h4 className="mt-4 font-display text-lg font-semibold text-ink">Industrial Trainee</h4>
          <p className="mt-2 text-sm leading-relaxed text-ink-dim">
            Currently building OTA and monitoring systems at Magicbits (Pvt) Ltd, Colombo.
          </p>
        </div>
      </div>
    </Section>
  );
}
