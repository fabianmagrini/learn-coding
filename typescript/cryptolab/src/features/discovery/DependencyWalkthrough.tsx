import { useState } from "react";
import fixture from "../../../fixtures/learning/dependency-paths.json";
import { ProvenanceLabel } from "../../components/LearningUi";
import { findDependencyPath } from "../../domain/dependencyPath";

const dependencies = new Map(Object.entries(fixture.dependencies));

export function DependencyWalkthrough() {
  const [service, setService] = useState(fixture.services[0]);
  const [traced, setTraced] = useState(false);
  const path = traced
    ? findDependencyPath(dependencies, service, fixture.provider)
    : undefined;

  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="dependency-walkthrough"
      style={{ overflowWrap: "anywhere" }}
    >
      <h2 id="dependency-walkthrough">
        Trace transitive cryptographic dependencies
      </h2>
      <p>
        <ProvenanceLabel kind="illustrative" /> A synthetic dependency snapshot
        contains a cryptographic provider. Select a service, inspect its direct
        dependencies, and predict how the provider enters its dependency chain.
      </p>
      <label>
        Service to trace{" "}
        <select
          value={service}
          onChange={(event) => {
            setService(event.target.value);
            setTraced(false);
          }}
        >
          {fixture.services.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
      <ul aria-label="Direct dependencies">
        {dependencies.get(service)?.map((name) => (
          <li key={name}>
            <code>{name}</code>
          </li>
        ))}
      </ul>
      <div>
        <button className="primary" onClick={() => setTraced(true)}>
          Trace provider dependency
        </button>
      </div>
      <div role="status">
        {traced && (
          <p>
            <ProvenanceLabel kind="derived" />{" "}
            {path
              ? path.length === 2
                ? "Direct provider dependency in this snapshot."
                : "Transitive provider dependency in this snapshot."
              : "No path to the provider in this snapshot."}
          </p>
        )}
      </div>
      {path && (
        <ol aria-label="Provider dependency path">
          {path.map((node) => (
            <li key={node}>
              <code>{node}</code>
            </li>
          ))}
        </ol>
      )}
      <p>
        Each step in the result is a dependency of the previous step. The chain
        describes resolved package relationships. Confirm the service’s
        configuration or observe execution to establish use of the provider.
      </p>
      <p>
        <a href="https://docs.npmjs.com/cli/v11/commands/npm-explain/">
          npm explain · Dependency chains
        </a>
        {" · "}
        <a href="https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/">
          npm package-lock.json reference
        </a>
      </p>
    </section>
  );
}
