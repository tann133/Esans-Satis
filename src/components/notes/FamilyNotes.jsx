"use client";
import { useState } from "react";
import Link from "next/link";

const VISIBLE = 6;

// Bir koku ailesindeki notalar: sade metin linkleri, aralarında nokta.
// Linkler her ekranda mavi ve altı çizili; tıklanabilir oldukları belli olsun.
// Nota sayısı arttığında kutu uzamasın diye ilk 6 nota görünür, gerisi "+N nota daha" ile açılır.
export function FamilyNotes({ notes, familyLabel }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? notes : notes.slice(0, VISIBLE);
  const hidden = notes.length - VISIBLE;

  return (
    <p className="text-small leading-relaxed text-fg-secondary">
      {visible.map((n, i) => (
        <span key={n.slug}>
          {i > 0 && <span aria-hidden> · </span>}
          <Link href={`/nota/${n.slug}`} className="text-primary underline decoration-1 underline-offset-4 transition-colors duration-150 ease-enter hover:text-primary-hover">
            {n.name}
          </Link>
        </span>
      ))}
      {hidden > 0 && (
        <>
          <span aria-hidden> · </span>
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            aria-expanded={expanded}
            aria-label={expanded ? `${familyLabel} notalarını daralt` : `${familyLabel} ailesindeki ${hidden} notayı daha göster`}
            className="inline-flex min-h-11 items-center text-primary transition-colors duration-150 ease-enter hover:text-primary-hover"
          >
            {expanded ? "Daha az" : `+${hidden} nota daha`}
          </button>
        </>
      )}
    </p>
  );
}
