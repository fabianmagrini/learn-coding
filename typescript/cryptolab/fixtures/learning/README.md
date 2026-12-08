# Learning fixtures

This directory contains deliberately synthetic, reusable inputs for lessons and tests. Fixtures make examples deterministic and prevent personal, confidential, or production data from entering the repository.

Allowed fixture categories include invented messages, public artifacts, malformed inputs, and tampered variants. Private keys and shared secrets must be generated ephemerally by the approved provider and must never be committed, logged, snapshotted, or persisted here.

Every fixture must state its teaching purpose, use obviously fictional identities, and avoid values that could be mistaken for production measurements. A tampered fixture must retain its untampered source so learners can compare them.

The [source-scan fixture](source-scan.js.txt) contrasts literal and configurable algorithm arguments with a comment and a plain string. Its parameters stand in for runtime values.

The [TLS observation fixtures](tls-observations.json) represent a policy match, a version mismatch, and missing handshake evidence. The hosts, timestamps, and leaf certificate summaries are synthetic.

The [dependency snapshot](dependency-paths.json) models direct, transitive, and missing paths to a fictional cryptographic provider. Its package names and versions are synthetic.

The [CBOM inventory](cbom-inventory.ts) uses selected exercise records to map asset metadata and provenance into CycloneDX. The vault record contains key type and size only.
