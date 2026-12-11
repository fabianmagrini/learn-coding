# Start here

CryptoLab is a post-quantum cryptography and crypto-agility playground for developers, reviewers, and curious learners. Allow 10 minutes for this orientation. You can read the worked example with only a browser or a Markdown viewer. For the interactive labs, follow the [local setup instructions](../../README.md#run-locally).

You’ll choose a learning path, interpret one cryptographic result, and find the evidence behind it.

For a mixed-experience group, use the [team workshop facilitator guide](TEAM-WORKSHOP.md).

## Choose a starting point

| If you want to… | Start with… |
| --- | --- |
| Learn hashing, encryption, signatures, and key establishment | [Beginner path](BEGINNER-PATH.md), about 65 minutes over four lessons |
| Connect cryptography to code, compatibility, and measurement | [Software-engineer path](SOFTWARE-ENGINEER-PATH.md), about 35 minutes |
| Review evidence and scope a remediation | [Security-engineer path](SECURITY-ENGINEER-PATH.md), about 25 minutes |
| Plan an enterprise rollout across services and partners | [Enterprise-architect path](ENTERPRISE-ARCHITECT-PATH.md), about 35 minutes |
| Work through a hybrid post-quantum migration | [Post-quantum migration path](POST-QUANTUM-MIGRATION-PATH.md), about 70 minutes |
| Trace a finding and check an AI-assisted recommendation | [AI and discovery path](AI-AND-DISCOVERY-PATH.md), about 30 minutes |

In the running app, the paths are on **Overview**. Use the [learning dashboard](LEARNING-DASHBOARD.md) to bookmark a path and resume guided lessons. Use the [algorithm catalogue](ALGORITHM-CATALOGUE.md) for a specific primitive or the [offline glossary](GLOSSARY.md) for a term.

## Try a first result

**In the app.** Open **Classical Crypto → Open guided SHA-256 lesson**. Read Learn, move to Predict, then open Run and select **Run SHA-256 comparison**. In Inspect, compare the two digests of `abc` and the digest of `abd`.

**Without running the app.** Predict which rows match, then compare these digest prefixes for the literal text shown, with no trailing newline.

| Input | SHA-256 digest prefix, first eight hexadecimal characters |
| --- | --- |
| `abc` | `ba7816bf` |
| `abc` | `ba7816bf` |
| `abd` | `a52d159f` |

A digest is the output of a hash function. The two `abc` inputs are identical and produce identical full digests. The different prefixes here also establish that the full digests of `abc` and `abd` differ. In the lab, use the full digest to inspect the comparison. [NIST Secure Hash Standard](https://csrc.nist.gov/pubs/fips/180-4/upd1/final)

## Read the evidence

Use the lab’s sample inputs. Some exercises run browser or server cryptography, some calculate results from inputs, and others use fictional scenarios to practice engineering decisions. Look for **measured**, **derived**, **illustrative**, and **hypothetical** labels. The provider and environment matter when comparing timings. Keep credentials and real sensitive records out of the lab. [Experiment runtime](../EXPERIMENT-RUNTIME.md) · [Security and educational boundaries](../SECURITY.md)

## Check your understanding

- **Does the digest recover the original message?** Hashing produces a digest. The authenticated-encryption lesson shows a different operation, recovering a message with its key after verifying it.
- **Does a local result describe production behavior?** Scope the result to its input and environment. A broader claim needs evidence from that environment.
- **Where can you pick up later?** Open the relevant written guide, or use **Learning dashboard** for locally saved guided-lesson progress.

## Continue

Reference checked and human review approved December 9, 2026. Continue with the [beginner path](BEGINNER-PATH.md) or browse the [learning guide index](README.md) for another topic. Read [cryptography fundamentals](CRYPTOGRAPHY-FUNDAMENTALS.md) to choose a primitive for each security goal.
