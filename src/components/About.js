import { BookOpen, GraduationCap, Trophy, Layers } from "lucide-react";
import Section from "./Section";
import { summary, awards } from "@/data/resume";

const championCount = awards.filter((a) => a.title.toLowerCase().includes("champion")).length;

export default function About() {
  return (
    <Section
      id="about"
      tone="dark"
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
            Telecommunication Engineering at the University of Moratuwa, with a strong interest in firmware engineering,
            embedded systems, and IoT. Through industrial training and award-winning
            engineering projects, I've gained hands-on experience developing embedded
            firmware, integrating sensors, designing cloud-connected systems, and
            building mobile applications.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-ink-dim sm:text-base">
            I enjoy developing complete embedded solutions by combining hardware,
            firmware, cloud technologies, and AI. My goal is to build reliable,
            intelligent products that solve practical engineering challenges.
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
            Winner of multiple national engineering competitions, including two
            SLIoT Challenge championships and the SPARK Startup Competition.
          </p>
        </div>
        <div className="rounded-2xl border border-surface-border bg-surface-card p-6">
          <Layers size={20} className="text-teal" />
          <h4 className="mt-4 font-display text-lg font-semibold text-ink">Full-Stack IoT</h4>
          <p className="mt-2 text-sm leading-relaxed text-ink-dim">
            Experienced across embedded firmware, cloud platforms, and mobile
            applications, enabling end-to-end IoT product development.
          </p>
        </div>
        <div className="rounded-2xl border border-surface-border bg-surface-card p-6">
          <GraduationCap size={20} className="text-teal" />
          <h4 className="mt-4 font-display text-lg font-semibold text-ink">Industrial Trainee</h4>
          <p className="mt-2 text-sm leading-relaxed text-ink-dim">
            Completed industrial training at Magicbits (Pvt) Ltd, where I contributed
            to OTA firmware, embedded monitoring systems, and cloud-connected IoT
            applications.
          </p>
        </div>
      </div>
    </Section>
  );
}
