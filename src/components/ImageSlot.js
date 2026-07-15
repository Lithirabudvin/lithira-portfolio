"use client";

import { useState } from "react";
import { ImageIcon } from "lucide-react";

/**
 * Renders an <img> for `src`. If the file doesn't exist yet (or `src` is
 * empty), falls back to a dashed placeholder showing the expected path, so
 * you can see exactly where to drop each photo later. Once you add the
 * real file at that path under /public, it swaps in automatically — no
 * code changes needed.
 */
export default function ImageSlot({ src, alt = "", ratio = "aspect-video", rounded = "", className = "" }) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex ${ratio} w-full flex-col items-center justify-center gap-2 border-2 border-dashed border-teal/30 bg-surface-card2 px-4 text-center ${rounded} ${className}`}
      >
        <ImageIcon size={24} className="text-teal/60" />
        <span className="text-[11px] leading-snug text-ink-faint">
          Add image at
          <br />
          <code className="text-ink-dim">{src || "public/images/..."}</code>
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={`${ratio} w-full object-cover ${rounded} ${className}`}
    />
  );
}
