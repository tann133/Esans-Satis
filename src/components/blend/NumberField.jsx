"use client";
import { useState } from "react";

// Ondalık sayı alanı: Türkçe virgülü kabul eder ("12,5"). Değer metin olarak tutulur, sayıya çevrilip bildirilir.
const toNumber = (text) => {
  const n = Number(String(text).replace(/\s/g, "").replace(",", "."));
  return Number.isFinite(n) ? n : NaN;
};
const toText = (n) => (Number.isFinite(n) ? String(n).replace(".", ",") : "");

export function NumberField({ id, label, value, onChange, unit, min = 0, max, hint, error, compact = false, labelHidden = false }) {
  const [text, setText] = useState(toText(value));
  const [lastValue, setLastValue] = useState(value);

  // Değer dışarıdan değişirse (ör. hazır oran düğmesi) metni güncelle
  if (!Object.is(value, lastValue)) {
    setLastValue(value);
    if (toNumber(text) !== value) setText(toText(value));
  }

  const handle = (e) => {
    const next = e.target.value.replace(/[^\d.,]/g, "");
    setText(next);
    const n = toNumber(next);
    if (!Number.isNaN(n)) {
      const clamped = Math.min(max ?? Infinity, Math.max(min, n));
      setLastValue(clamped);
      onChange(clamped);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={labelHidden ? "sr-only" : "text-small font-medium"}>{label}</label>
      <div className={`flex h-12 items-center border bg-surface ${error ? "border-danger" : "border-line-strong"} ${compact ? "w-28" : ""}`}>
        <input
          id={id}
          inputMode="decimal"
          value={text}
          onChange={handle}
          onBlur={() => setText(toText(value))}
          aria-invalid={error ? true : undefined}
          aria-describedby={hint || error ? `${id}-hint` : undefined}
          className="data h-full w-full min-w-0 bg-transparent px-3 text-body text-fg focus-visible:outline-none"
        />
        {unit && <span className="data shrink-0 pr-3 text-small text-fg-secondary">{unit}</span>}
      </div>
      {(error || hint) && (
        <p id={`${id}-hint`} className={`text-small ${error ? "text-danger" : "text-fg-secondary"}`}>{error ?? hint}</p>
      )}
    </div>
  );
}
