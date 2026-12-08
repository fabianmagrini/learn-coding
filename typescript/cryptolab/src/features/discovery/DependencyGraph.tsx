import { useState } from "react";
import fixture from "../../../fixtures/learning/dependency-paths.json";
import { ProvenanceLabel } from "../../components/LearningUi";
import { findDependencyPath } from "../../domain/dependencyPath";
import "./DependencyGraph.css";

const dependencies = new Map(Object.entries(fixture.dependencies));
const nodeWidth = 164;
const nodeHeight = 52;

// Fixed lanes keep this small teaching graph readable across snapshots.
const layout = [
  ["casework.example.test", 0, 0],
  ["example-record-client@4.1.0", 1, 0],
  ["example-envelope-sdk@1.8.0", 2, 0],
  ["example-crypto-provider@2.4.0", 3, 0],
  ["gateway.example.test", 0, 1],
  ["support.example.test", 0, 2],
  ["example-ticket-formatter@1.2.0", 1, 2],
] as const satisfies readonly [
  keyof typeof fixture.dependencies,
  number,
  number,
][];

const positions = new Map<string, { x: number; y: number }>(
  layout.map(([name, column, row]) => [
    name,
    { x: 8 + column * 202, y: 8 + row * 72 },
  ]),
);
const edges = Array.from(dependencies).flatMap(([consumer, packages]) =>
  packages.map((dependency) => {
    const from = positions.get(consumer)!;
    const to = positions.get(dependency)!;
    return {
      consumer,
      dependency,
      start: from.x + nodeWidth,
      startY: from.y + nodeHeight / 2,
      end: to.x,
      endY: to.y + nodeHeight / 2,
    };
  }),
);

export function DependencyGraph() {
  const [selected, setSelected] = useState(fixture.provider);
  const outgoing = dependencies.get(selected) ?? [];
  const incoming = edges
    .filter(({ dependency }) => dependency === selected)
    .map(({ consumer }) => consumer);
  const reaching = fixture.services.filter(
    (service) =>
      service !== selected &&
      findDependencyPath(dependencies, service, selected),
  );

  return (
    <section
      className="panel lesson-stack"
      aria-labelledby="discovery-dependency-graph"
    >
      <h2 id="discovery-dependency-graph">Explore the dependency graph</h2>
      <p>
        <ProvenanceLabel kind="illustrative" /> Arrows point from a service or
        package to a dependency. Select a node to see its direct connections and
        all services that reach it in the synthetic snapshot.
      </p>
      <div
        className="dependency-graph-scroll"
        role="group"
        aria-label="Scrollable dependency graph"
        tabIndex={0}
      >
        <div className="dependency-graph-layout">
          {edges.map(({ consumer, dependency, start, startY, end, endY }) => {
            const joint = end - 19;
            return (
              <span
                key={`${consumer}:${dependency}`}
                aria-hidden="true"
                className="dependency-graph-edge"
              >
                <span
                  className="dependency-graph-horizontal"
                  style={{ left: start, top: startY, width: joint - start }}
                />
                <span
                  className="dependency-graph-vertical"
                  style={{
                    left: joint,
                    top: Math.min(startY, endY),
                    height: Math.abs(endY - startY),
                  }}
                />
                <span
                  className="dependency-graph-horizontal dependency-graph-arrow"
                  style={{ left: joint, top: endY, width: end - joint }}
                />
              </span>
            );
          })}
          {Array.from(positions, ([name, { x, y }]) => (
            <button
              className="dependency-graph-node"
              key={name}
              style={{ left: x, top: y, width: nodeWidth, height: nodeHeight }}
              aria-pressed={name === selected}
              onClick={() => setSelected(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <div role="status" className="dependency-graph-summary">
        <p>
          <ProvenanceLabel kind="derived" /> Selected:{" "}
          <strong>{selected}</strong>
        </p>
        <dl>
          <dt>Direct dependencies</dt>
          <dd>{outgoing.join(", ") || "None in this snapshot"}</dd>
          <dt>Direct dependents</dt>
          <dd>{incoming.join(", ") || "None in this snapshot"}</dd>
          <dt>Services that reach this node</dt>
          <dd>{reaching.join(", ") || "None in this snapshot"}</dd>
        </dl>
      </div>
    </section>
  );
}
