# Read a cryptographic dependency graph

For developers who have completed the [transitive dependency walkthrough](TRANSITIVE-CRYPTOGRAPHIC-DEPENDENCIES.md). Allow five minutes. You will read the direction of a relationship, identify a shared provider, and distinguish direct consumers from services affected through intermediate packages.

## Explore the snapshot

Open **Discovery & CBOM → Explore the dependency graph**. An arrow from a service or package points to its dependency. The graph and text summary use the [same synthetic snapshot](../../fixtures/learning/dependency-paths.json) as the walkthrough.

1. Select the provider. Its direct dependents are the envelope SDK and the gateway. The Casework service also reaches it through the record client and the envelope SDK.
2. Select the record client. Compare **Direct dependencies** with **Direct dependents**. The client depends on the SDK, and Casework depends on the client.
3. Select the ticket formatter. The Support service reaches it through a separate path in this snapshot.

The text summary gives the same direct and transitive relationships without requiring the diagram. The graph displays one node per recorded package version or service. The example derives reachability from the fixture; runtime use and deployment scope need separate evidence.

## Check your interpretation

- **Which services should be reviewed if the provider changes?** Review Casework and the gateway in this snapshot. Each reaches the provider, though their paths differ.
- **Does the longest path imply the highest operational risk?** Path length reflects dependency indirection. Assess inventory evidence, affected usage, and service impact before assigning priority.

## Next step

Human review approved December 8, 2026. The [next backlog item](../LEARNING-BACKLOG.md#m9--discovery-and-cbom-learning-path) uses dependency and inventory evidence to prioritize migration work.
