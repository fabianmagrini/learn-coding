import { useRef, useState } from "react";
import { searchGlossary } from "../../domain/glossary";

export function CryptoGlossary() {
  const [query, setQuery] = useState("");
  const field = useRef<HTMLInputElement>(null);
  const results = searchGlossary(query);

  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="cryptography-glossary"
    >
      <h2 id="cryptography-glossary">Cryptography glossary</h2>
      <label>
        Search glossary{" "}
        <input
          ref={field}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <div>
        <button
          className="ghost"
          disabled={!query}
          onClick={() => {
            setQuery("");
            field.current?.focus();
          }}
        >
          Clear glossary search
        </button>
      </div>
      <p role="status">
        {results.length === 0
          ? "No terms match your search."
          : `${results.length} ${results.length === 1 ? "term" : "terms"}.`}
      </p>
      {results.length > 0 && (
        <dl>
          {results.map(({ term, expansion, definition, href }) => (
            <div key={term}>
              <dt>
                <strong>{term}</strong>
                {expansion && ` · ${expansion}`}
              </dt>
              <dd>
                {definition} <a href={href}>Explore {term} in the lab</a>
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
