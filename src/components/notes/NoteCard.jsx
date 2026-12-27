import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatCount } from "@/lib/format";

// Nota kartı: görsel yok; ad, aile ve piramitteki yer, kısa tanım ve esans sayısı
export function NoteCard({ note }) {
  return (
    <article className="relative flex h-full flex-col gap-3 border-r border-b border-line p-5 transition-colors duration-150 ease-enter hover:bg-surface-subtle">
      <p className="eyebrow">
        {note.family?.label && <span className="text-primary">{note.family.label}</span>}
        {note.family?.label && (note.layer?.label ?? note.layer) && " · "}
        {note.layer?.label ?? note.layer}
      </p>
      <h3 className="text-h3">
        <Link href={`/nota/${note.slug}`} className="after:absolute after:inset-0">{note.name}</Link>
      </h3>
      <p className="line-clamp-3 text-small text-fg-secondary">{note.summary}</p>
      <div className="mt-auto flex items-center justify-between gap-2 pt-2">
        <span className="data text-small text-fg-secondary">{formatCount(note.count)} esans</span>
        <ArrowRight size={16} strokeWidth={1.5} aria-hidden className="text-primary" />
      </div>
    </article>
  );
}
