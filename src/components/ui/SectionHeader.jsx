import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SectionHeader({ eyebrow, title, text, link }) {
  return (
    <div className="mb-10 flex items-end justify-between gap-6">
      <div className="flex flex-col gap-2">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="text-h2">{title}</h2>
        {text && <p className="max-w-prose text-body text-fg-secondary">{text}</p>}
      </div>
      {link && <TextLink href={link.href} className="shrink-0">{link.label}</TextLink>}
    </div>
  );
}

export function TextLink({ href, children, className = "" }) {
  return (
    <Link href={href} className={`flex min-h-11 items-center gap-2 text-small text-primary transition-colors duration-150 ease-enter hover:text-primary-hover ${className}`}>
      {children} <ArrowRight size={16} strokeWidth={1.5} aria-hidden />
    </Link>
  );
}
