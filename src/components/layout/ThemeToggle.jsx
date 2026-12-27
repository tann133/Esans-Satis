"use client";
import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

const options = [
  { value: "light", label: "Açık tema", Icon: Sun },
  { value: "dark", label: "Koyu tema", Icon: Moon },
];

const noop = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  // Sunucuda tema bilinmez; seçili durum yalnızca istemcide gösterilir
  const mounted = useSyncExternalStore(noop, () => true, () => false);

  return (
    <div role="group" aria-label="Tema" className="flex border border-line">
      {options.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          aria-label={label}
          aria-pressed={mounted && resolvedTheme === value}
          onClick={() => setTheme(value)}
          className="flex size-11 items-center justify-center text-fg-secondary transition-colors duration-150 ease-enter hover:bg-surface-subtle aria-pressed:bg-primary-soft aria-pressed:text-primary"
        >
          <Icon size={16} strokeWidth={1.5} />
        </button>
      ))}
    </div>
  );
}
