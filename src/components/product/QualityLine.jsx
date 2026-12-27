// Kartın üst şeridi: tek satır; kalite uzunsa "…" ile kesilir, cinsiyet her zaman görünür
export function QualityLine({ quality, gender }) {
  return (
    <p className="eyebrow flex min-w-0 whitespace-nowrap" title={`${quality} · ${gender}`}>
      <span className="truncate">{quality}</span>
      <span className="shrink-0">&nbsp;· {gender}</span>
    </p>
  );
}
