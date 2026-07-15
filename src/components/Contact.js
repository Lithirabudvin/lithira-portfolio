"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons";
import { profile } from "@/data/resume";
import Section from "./Section";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const body = `From: ${form.name} (${form.email})\n\n${form.message}`;
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
      form.subject || "Portfolio inquiry"
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  return (
    <Section
      id="contact"
      tone="dark"
      title="Get In"
      accent="Touch"
      subtitle="Open to firmware, embedded systems, and IoT roles or collaborations — I'd love to hear from you."
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
          <h3 className="font-display text-xl font-semibold text-ink">Let&apos;s Connect</h3>
          <p className="mt-3 text-sm leading-relaxed text-ink-dim">
            Whether it&apos;s a firmware role, an IoT collaboration, or just a technical chat —
            I&apos;m always open to connecting with fellow builders.
          </p>

          <div className="mt-6 space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-4 rounded-2xl border border-surface-border bg-surface-card p-5 transition-colors hover:border-teal/40"
            >
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-teal-soft text-teal">
                <Mail size={18} />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-faint">Email</p>
                <p className="text-sm text-ink">{profile.email}</p>
              </div>
            </a>

            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-4 rounded-2xl border border-surface-border bg-surface-card p-5 transition-colors hover:border-teal/40"
            >
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-teal-soft text-teal">
                <Phone size={18} />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-faint">Phone</p>
                <p className="text-sm text-ink">{profile.phone}</p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-surface-border bg-surface-card p-5">
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-teal-soft text-teal">
                <MapPin size={18} />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-ink-faint">Location</p>
                <p className="text-sm text-ink">{profile.location}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-surface-border text-ink-dim transition-colors hover:border-teal/50 hover:text-teal"
            >
              <GithubIcon size={16} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-surface-border text-ink-dim transition-colors hover:border-teal/50 hover:text-teal"
            >
              <LinkedinIcon size={16} />
            </a>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="rounded-2xl border border-surface-border bg-surface-card p-7"
        >
          <h3 className="font-display text-xl font-semibold text-ink">Send a Message</h3>

          <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-faint">
                Your Name
              </span>
              <input
                required
                name="name"
                value={form.name}
                onChange={onChange}
                placeholder="Enter your name"
                className="w-full rounded-lg border border-surface-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-teal/50 focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-faint">
                Email Address
              </span>
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={onChange}
                placeholder="Enter your email"
                className="w-full rounded-lg border border-surface-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-teal/50 focus:outline-none"
              />
            </label>
          </div>

          <label className="mt-5 block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-faint">
              Subject
            </span>
            <input
              name="subject"
              value={form.subject}
              onChange={onChange}
              placeholder="What is this regarding?"
              className="w-full rounded-lg border border-surface-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-teal/50 focus:outline-none"
            />
          </label>

          <label className="mt-5 block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-faint">
              Message
            </span>
            <textarea
              required
              rows={5}
              name="message"
              value={form.message}
              onChange={onChange}
              placeholder="Tell me about your inquiry..."
              className="w-full resize-none rounded-lg border border-surface-border bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-teal/50 focus:outline-none"
            />
          </label>

          <button
            type="submit"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-teal py-3 text-sm font-semibold text-surface transition-transform hover:-translate-y-0.5"
          >
            Send Message <Send size={15} />
          </button>
          <p className="mt-3 text-center text-xs text-ink-faint">
            Opens your email app with this message pre-filled.
          </p>
        </form>
      </div>
    </Section>
  );
}
