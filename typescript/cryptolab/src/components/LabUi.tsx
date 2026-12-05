import { Check, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

export type Tone = "green" | "amber" | "red" | "blue";

export function Pill({
  children,
  tone = "green",
}: {
  children: ReactNode;
  tone?: Tone;
}) {
  return (
    <span className={`pill ${tone}`}>
      <span className="pill-dot" />
      {children}
    </span>
  );
}

export function LabShell({
  no,
  title,
  sub,
  tag,
  children,
}: {
  no: string;
  title: string;
  sub: string;
  tag: string;
  children: ReactNode;
}) {
  return (
    <div className="page fade-in">
      <header className="lab-header">
        <div>
          <span className="lab-marker">LAB {no}</span>
          <Pill tone="blue">{tag}</Pill>
          <h1>{title}</h1>
          <p>{sub}</p>
        </div>
        <div className="lab-glyph">{no}</div>
      </header>
      {children}
    </div>
  );
}

export function ConceptCard({
  title,
  text,
  items,
}: {
  title: string;
  text: string;
  items: string[];
}) {
  return (
    <aside className="panel concept">
      <Sparkles />
      <span className="eyebrow">Concept</span>
      <h2>{title}</h2>
      <p>{text}</p>
      {items.map((item) => (
        <div key={item}>
          <Check size={14} />
          {item}
        </div>
      ))}
    </aside>
  );
}

export function AlgorithmStrip({
  items,
  active,
  onSelect,
}: {
  items: string[];
  active: string;
  onSelect?: (item: string) => void;
}) {
  return (
    <div
      className="algorithm-strip"
      role="tablist"
      aria-label="Classical algorithms"
    >
      {items.map((item) => (
        <button
          role="tab"
          aria-selected={item === active}
          key={item}
          className={item === active ? "active" : ""}
          onClick={() => onSelect?.(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
