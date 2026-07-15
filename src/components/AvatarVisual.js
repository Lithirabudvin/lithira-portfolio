import ImageSlot from "./ImageSlot";
import { profile } from "@/data/resume";

export default function AvatarVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-sm animate-float">
      <div className="absolute inset-0 rounded-full bg-teal/15 blur-3xl" />
      <div className="absolute inset-0 rounded-full border-2 border-teal/40" />
      <div className="absolute inset-3 overflow-hidden rounded-full border border-surface-border bg-surface-card">
        <ImageSlot
          src={profile.photo}
          alt={profile.name}
          ratio="aspect-square"
          rounded="rounded-full"
          className="h-full"
        />
      </div>
    </div>
  );
}
