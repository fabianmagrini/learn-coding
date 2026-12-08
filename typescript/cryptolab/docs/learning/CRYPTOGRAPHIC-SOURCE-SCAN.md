# Trace cryptographic algorithms to source code

For developers and reviewers familiar with the [asset taxonomy](CRYPTOGRAPHIC-ASSET-TAXONOMY.md). Allow five minutes. You will identify an algorithm literal at a call site, trace a result to its source line, and recognize where evidence is still missing.

## Inspect the fixture

Open **Discovery & CBOM → Trace algorithms to source code**. Read the [synthetic snippet](../../fixtures/learning/source-scan.js.txt), predict the findings, then select **Scan example source**. The Node.js API definitions identify the first argument of both calls as the algorithm. [Node.js createHash](https://nodejs.org/api/crypto.html#cryptocreatehashalgorithm-options) · [Node.js createCipheriv](https://nodejs.org/api/crypto.html#cryptocreatecipherivalgorithm-key-iv-options)

| Line | Observation | What to record |
| --- | --- | --- |
| 4 | Commented call | No call site in this example |
| 5 | Plain string outside a call | No evidence of algorithm selection |
| 6 | Literal argument to createHash | Source location and the literal `sha256` |
| 7 | Literal argument to createCipheriv | Source location and the literal `aes-256-gcm` |
| 9 | Identifier passed to createHash | Source location and the unresolved configuration reference |

The **derived** findings come from matching a narrow text pattern in the **illustrative** fixture. The example includes references named `key` and `iv` and keeps their values outside the scan. For a real inventory, follow computed inputs to configuration, confirm which function the symbol resolves to, and use runtime measurements or logs if you need evidence of observed use.

## Check your interpretation

- **Why is the comment skipped even though it contains an algorithm name?** The example looks for a declaration that calls a recognized API. A comment at that location provides no such call.
- **What should you record for the configurable call?** Record the location as an unresolved candidate. Confirm configuration or runtime evidence before assigning an algorithm.
- **Does the list cover all possible algorithm uses in a repository?** The matcher handles the fixture’s simple declarations. Variable aliases, multiline syntax, other APIs, and calls in dependencies need additional analysis.

## Next step

API references checked and human review approved December 8, 2026. Continue with [certificate and TLS discovery](CERTIFICATE-AND-TLS-DISCOVERY.md) to compare an offline handshake observation with intended policy.
