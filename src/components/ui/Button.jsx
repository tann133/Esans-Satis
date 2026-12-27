import Link from "next/link";

const variants = {
  primary: "bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-active",
  secondary: "border border-line-strong text-fg hover:bg-surface-subtle",
};

const base = "inline-flex h-12 items-center justify-center px-6 text-button transition-colors duration-150 ease-enter";

export function Button({ variant = "primary", href, className = "", ...props }) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (href) return <Link href={href} className={cls} {...props} />;
  return <button type="button" className={cls} {...props} />;
}
