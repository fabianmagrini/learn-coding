import { useState } from "react";
import { searchAlgorithms } from "../../domain/algorithmCatalogue";

export function AlgorithmCatalogue() {
  const [query, setQuery] = useState("");
  const results = searchAlgorithms(query);

  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="algorithm-catalogue"
    >
      <h2 id="algorithm-catalogue">Algorithm catalogue</h2>
      <label>
        Search by algorithm, family, or purpose{" "}
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>
      <p role="status">
        {results.length === 0
          ? "No algorithms match your search."
          : `${results.length} ${results.length === 1 ? "result" : "results"}.`}
      </p>
      {results.length > 0 && (
        <ul aria-label="Matching algorithms">
          {results.map(({ name, family, purpose, href }) => (
            <li key={name}>
              <a href={href}>{name}</a> · {family} · {purpose}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
