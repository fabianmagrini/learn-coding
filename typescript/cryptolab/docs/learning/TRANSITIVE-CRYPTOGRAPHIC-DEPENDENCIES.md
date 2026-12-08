# Trace transitive cryptographic dependencies

For developers and reviewers familiar with the [asset taxonomy](CRYPTOGRAPHIC-ASSET-TAXONOMY.md). Allow five minutes. You will trace a provider through resolved dependencies and identify what additional evidence establishes that a service uses it at runtime.

## Try it

Open **Discovery & CBOM → Trace transitive cryptographic dependencies**. The [illustrative snapshot](../../fixtures/learning/dependency-paths.json) is a simplified representation of resolved dependencies. All service and package names are fictional.

1. Select `casework.example.test` and inspect its one direct dependency. Predict whether the provider is reachable before tracing.
2. Follow the derived path from the service to the record client, the envelope SDK, and the provider. Each step depends directly on the next. The provider is transitive from the service’s perspective.
3. Trace `gateway.example.test` to see a direct provider dependency, then select `support.example.test` to see a case with no path in the snapshot.

An npm lockfile describes a resolved dependency tree. In an installed project, `npm explain <package>` shows why a package is included. Use the version and package identity when recording the evidence. [npm lockfile reference](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/) · [npm explain reference](https://docs.npmjs.com/cli/v11/commands/npm-explain/)

## Check your interpretation

- **How can a provider be present even though the service declares only the record client?** One of the dependencies below the record client brings it in. The path identifies the intermediate SDK.
- **Is the provider active whenever this service runs?** The snapshot records dependency relationships. Trace the call site, check configuration, or observe execution to establish runtime use.
- **Does a missing path cover other builds or provider versions?** The result applies to this snapshot and the selected provider. Repeat the analysis for other builds and runtime environments.

## Next step

References checked and human review approved December 8, 2026. Continue with [discovery evidence confidence](DISCOVERY-EVIDENCE-CONFIDENCE.md) to decide when a dependency result supports a claim and when it needs corroboration.
