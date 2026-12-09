import { useId, useRef } from "react";
import { getGlossaryTerm, type GlossaryTermName } from "../domain/glossary";
import "./GlossaryTerm.css";

export function GlossaryTerm({ term }: { term: GlossaryTermName }) {
  const panelId = useId();
  const titleId = useId();
  const closeButton = useRef<HTMLButtonElement>(null);
  const entry = getGlossaryTerm(term);
  if (!entry) return null;

  return (
    <div>
      <button
        type="button"
        className="ghost"
        popoverTarget={panelId}
        aria-haspopup="dialog"
      >
        Define {entry.term}
      </button>
      <div
        id={panelId}
        popover="auto"
        role="dialog"
        aria-labelledby={titleId}
        className="lesson-glossary-definition"
        onToggle={(event) => {
          if (event.currentTarget.matches(":popover-open"))
            closeButton.current?.focus();
        }}
      >
        <h3 id={titleId}>
          {entry.term}
          {entry.expansion && ` · ${entry.expansion}`}
        </h3>
        <p>{entry.definition}</p>
        <button
          type="button"
          className="ghost"
          ref={closeButton}
          popoverTarget={panelId}
          popoverTargetAction="hide"
        >
          Close definition
        </button>
      </div>
    </div>
  );
}
