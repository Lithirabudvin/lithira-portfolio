import { profile } from "@/data/resume";

export default function Footer() {
  return (
    <footer className="tone-dark border-t border-surface-border bg-surface px-6 py-8 md:px-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 text-xs text-ink-faint sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <p>Built with Next.js &amp; Tailwind CSS</p>
      </div>
    </footer>
  );
}
