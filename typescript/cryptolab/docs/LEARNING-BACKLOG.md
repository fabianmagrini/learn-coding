# CryptoLab learning backlog

This is the source of truth for CryptoLab's educational experience roadmap. Update item status and acceptance evidence in the same change that implements an item.

## Tracking conventions

| Marker | Status | Meaning |
| --- | --- | --- |
| `[ ]` | Planned | Accepted into the backlog but not started |
| `[-]` | In progress | Active implementation work exists |
| `[x]` | Complete | Acceptance criteria are implemented and verified |
| `[?]` | Blocked | Cannot proceed; document the blocker beside the item |

Priorities are `P0` (milestone-critical), `P1` (important), and `P2` (enhancement). Stable IDs must not be reused. If scope is removed, retain the item and mark it cancelled with a short decision note.

## AF — Architecture Fitness (complete)

**Goal:** Make CryptoLab an inspectable example of deep modules, explicit dependency direction, modern tooling, and layered verification.

- [x] **AF.1 · P0** — Extract laboratory behavior behind a feature public surface — Evidence: [feature index](../src/features/index.ts) and [application composition](../src/App.tsx)
- [x] **AF.2 · P0** — Enforce dependency direction in CI — Evidence: [architecture fitness check](../scripts/check-architecture.mjs), invoked by `.github/workflows/cryptolab-ci.yml`
- [x] **AF.3 · P0** — Format the complete TypeScript source tree — Evidence: [canonical scripts](../package.json)
- [x] **AF.4 · P0** — Document deep-module and technology policy — Evidence: [engineering standards](ENGINEERING-STANDARDS.md) and [ADR 0006](decisions/0006-deep-feature-modules.md)
- [x] **AF.5 · P0** — Align current browser tooling and full verification — Evidence: [package manifest](../package.json), [Playwright configuration](../playwright.config.ts), and [testing strategy](TESTING.md)

## Backlog status

Architecture Fitness and all 12 learning milestones are complete. The original learning milestones have acceptance evidence. Follow-up work is tracked below.

The final approved item was M2.11. Learners can follow a recommended lesson, revisit related concepts, and find primary references in a consistent format. The [ML-KEM](../e2e/ml-kem-lesson.spec.ts) and [SHA-256](../e2e/sha-256-lesson.spec.ts) journeys exercise the shared shell and isolated progress.

**Delivery foundation:** [agent instructions](../AGENTS.md), [lesson authoring guide](CONTRIBUTING-LESSONS.md), [lesson contracts](../src/learning/schema.ts), and [architecture decisions](decisions/README.md).

## Team workshop follow-up

- [x] **TW.1 · P1** — Offer a direct first experiment, an open-ended Crypto Storm team challenge, and a facilitator guide with an offline fallback. Implementation approved. A mixed-level pilot is pending. Evidence: [first experiment journey](../e2e/first-experiment.spec.ts), [team challenge journey](../e2e/crypto-storm.spec.ts), and [facilitator guide](learning/TEAM-WORKSHOP.md).

## Shared lesson model

Every complete lesson follows this sequence:

1. **Learn** — introduce the concept.
2. **Predict** — record the learner's expectation.
3. **Run** — execute a real or explicitly labelled simulated experiment.
4. **Inspect** — explain artifacts and evidence.
5. **Challenge** — safely produce and understand a failure.
6. **Check** — answer explained knowledge questions.
7. **Continue** — recommend the next concept.

Every lesson includes objectives, prerequisites, estimated time, progressive depth, misconceptions, primary references, provenance labels, and locally saved progress.

---

## M1 — Gold-standard ML-KEM-768 lesson (complete)

**Goal:** Establish the reusable educational pattern through the most important post-quantum experiment.  
**Estimate:** 2–3 weeks.  
**Milestone done when:** A learner completes the lesson, executes real ML-KEM-768, inspects public evidence, explores safe failures, explains the authentication boundary, passes the knowledge check, and resumes after refresh.

- [x] **M1.1 · P0 — Reusable lesson shell** — Evidence: [lesson shell](../src/components/LessonShell.tsx) and [progress contract](../src/learning/progress.ts)
  - Direct lesson URL, section progress, previous/next navigation, resume/reset, estimated time, prerequisites, objectives, and optional depth.
  - Acceptance: keyboard-complete, refresh-safe, reusable without ML-KEM-specific logic.
- [x] **M1.2 · P0 — Objectives and prerequisite check** · Depends on M1.1 — Evidence: [ML-KEM lesson](../src/features/pqc/PqcLab.tsx)
  - Cover public/private keys, shared secrets, symmetric encryption, and untrusted channels.
  - Acceptance: skippable; incorrect answers link to refreshers; no certification claim.
- [x] **M1.3 · P0 — Interactive KEM sequence** · Depends on M1.1 — Evidence: [interactive lesson](../src/features/pqc/PqcLab.tsx) and [KEM domain model](../src/domain/kem.ts)
  - Key generation, public-key transfer, encapsulation, ciphertext transfer, and decapsulation.
  - Acceptance: forward/back/reset; synchronized participants and artifacts; secrets never shown on the channel.
- [x] **M1.4 · P0 — Prediction prompts** · Depends on M1.3 — Evidence: [prediction activity](../src/features/pqc/PqcLab.tsx)
  - Predict public artifacts, transmitted values, tampering behavior, and authentication properties.
  - Acceptance: predictions precede results and misconceptions receive explanations.
- [x] **M1.5 · P0 — Real ML-KEM execution** · Uses existing experiment runtime — Evidence: [provider](../server/providers/nobleKemProvider.ts), [orchestration](../server/experimentService.ts), and [lesson run](../src/features/pqc/PqcLab.tsx)
  - Execute key generation, encapsulation, decapsulation, secret comparison, measurement, and evidence persistence.
  - Acceptance: opaque private key; redacted shared secret; exact sizes; claim provenance; educational failure state.
- [x] **M1.6 · P0 — Artifact inspector** · Depends on M1.5 — Evidence: [artifact inspector](../src/features/pqc/PqcLab.tsx)
  - Explain public key, key handle, ciphertext, shared-secret length, provider, duration, and assertions.
  - Acceptance: diagram synchronization, protected-material guidance, size and provenance always visible.
- [x] **M1.7 · P0 — Safe failure challenges** · Depends on M1.5 — Evidence: [challenge activities](../src/features/pqc/PqcLab.tsx) and [real tamper assertion](../server/providers/nobleKemProvider.ts)
  - Modified ciphertext, wrong private key, random ciphertext, ciphertext/application-data confusion, and false authentication assumptions.
  - Acceptance: synthetic-only; mathematical/protocol/policy classification; resettable; implicit rejection explained.
- [x] **M1.8 · P1 — Module-LWE intuition** · Depends on M1.3 — Evidence: [optional mathematical depth](../src/features/pqc/PqcLab.tsx)
  - Vectors, matrices, modular arithmetic, structured lattices, small errors, and simplified adjustable-noise visualization.
  - Acceptance: simplifications clearly labelled and mathematical depth is optional.
- [x] **M1.9 · P1 — Engineering and enterprise implications** · Depends on M1.6 — Evidence: [lesson guide](learning/ML-KEM-768.md)
  - Sizes, TLS implications, authentication, hybrid deployment, lifecycle, interoperability, versioning, downgrade resistance, migration sequencing.
- [x] **M1.10 · P1 — Knowledge check** · Depends on M1.2–M1.9 — Evidence: [explained assessment](../src/features/pqc/PqcLab.tsx)
  - Five to eight explained, retryable questions with local completion tracking.
- [x] **M1.11 · P0 — Primary references and provenance** — Evidence: [validated lesson content](../src/learning/mlKemLesson.ts) and [learning guide](learning/ML-KEM-768.md)
  - NIST FIPS 203, NIST SP 800-227, provider documentation, and relevant protocol sources.
  - Acceptance: security and size claims cite primary sources and use standard-defined/measured/illustrative/hypothetical/derived labels.
- [x] **M1.12 · P0 — Accessibility and journey tests** · Depends on all M1 work — Evidence: [complete journey](../e2e/ml-kem-lesson.spec.ts) and [accessibility suite](../e2e/accessibility.spec.ts)
  - Navigation, persistence, prediction, execution, failures, quiz feedback, mobile, keyboard, reduced motion, labels, and console cleanliness.

---

## M2 — Learning platform foundation (complete)

**Goal:** Generalize the M1 lesson infrastructure for every laboratory.

- [x] **M2.1 · P0** — Typed lesson and section definitions — Evidence: [versioned lesson schema](../src/learning/schema.ts) and [schema tests](../src/learning/schema.test.ts)
- [x] **M2.2 · P0** — Typed activity schema and content validation — Evidence: [discriminated activity schema](../src/learning/schema.ts) and [authoring rules](CONTRIBUTING-LESSONS.md)
- [x] **M2.3 · P0** — Versioned local progress storage — Evidence: [storage tests](../src/learning/progress.test.ts)
- [x] **M2.4 · P0** — Resume, reset, and completion summaries — Evidence: [lesson shell](../src/components/LessonShell.tsx) and [SHA-256 journey](../e2e/sha-256-lesson.spec.ts)
- [x] **M2.5 · P1** — Quick, engineering, mathematical, and enterprise depth levels — Evidence: [lesson shell](../src/components/LessonShell.tsx)
- [x] **M2.6 · P0** — Reusable prediction activities — Evidence: [shared choice activity](../src/components/LearningUi.tsx)
- [x] **M2.7 · P0** — Reusable challenge activities. Human review approved. Evidence: [shared controls and feedback](../src/components/LearningUi.tsx), [provider-backed integration](../src/components/ExperimentLesson.tsx), and [browser coverage](../e2e/challenge-activity.spec.ts).
- [x] **M2.8 · P0** — Reusable knowledge checks with explained answers. Human review approved. Evidence: [shared check renderer](../src/components/LearningUi.tsx), [answer tests](../src/learning/knowledgeCheck.test.ts), [typed ML-KEM questions](../src/learning/mlKemLesson.ts), and [legacy progress browser coverage](../e2e/knowledge-check.spec.ts).
- [x] **M2.9 · P0** — Claim provenance component — Evidence: [shared learning UI](../src/components/LearningUi.tsx)
- [x] **M2.10 · P1** — Accessible glossary popover approved. Evidence: [shared definition control](../src/components/GlossaryTerm.tsx), [canonical glossary](../src/domain/glossary.ts), and [keyboard and accessibility tests](../e2e/glossary-popover.spec.ts).
- [x] **M2.11 · P1** — Related concepts and next-lesson recommendations. Human review approved. Evidence: [shared recommendations and references](../src/components/LessonRecommendations.tsx), [lesson route lookup](../src/domain/algorithmCatalogue.ts), and [browser navigation tests](../e2e/lesson-recommendations.spec.ts).
- [x] **M2.12 · P1** — Learner progress export and deletion — Evidence: [progress hook](../src/components/useLessonProgress.ts) and [ML-KEM journey](../e2e/ml-kem-lesson.spec.ts)

**Done when:** A new lesson is primarily typed content and activities, without duplicating navigation, progress, quiz, reference, or persistence logic.

## M3 — Classical cryptography learning path (complete)

**Goal:** Teach the foundations required for post-quantum learning.

- [x] **M3.1 · P0** — SHA-256: determinism, avalanche effect, preimage resistance, and hashing versus encryption. Human review approved. Evidence: [typed lesson](../src/learning/sha256Lesson.ts) and [browser acceptance coverage](../e2e/sha-256-lesson.spec.ts).
- [x] **M3.2 · P0** — HMAC: shared-key authentication and MAC versus signature. Human content review approved. Evidence: [typed lesson](../src/learning/hmacLesson.ts), [published-vector test](../src/domain/hmac.test.ts), and [browser journey](../e2e/hmac-lesson.spec.ts).
- [x] **M3.3 · P0** — HKDF: extract/expand, salt, context, and domain separation. Human content review approved. Evidence: [typed lesson](../src/learning/hkdfLesson.ts), [RFC vector and comparison tests](../src/domain/hkdf.test.ts), and [browser journey](../e2e/hkdf-lesson.spec.ts).
- [x] **M3.4 · P0** — AES-256-GCM: confidentiality, integrity, nonce, tag, associated data, and tampering. Human content review approved. Evidence: [typed lesson](../src/learning/aesGcmLesson.ts), [Web Crypto behavior tests](../src/domain/classicalCrypto.test.ts), and [browser journey](../e2e/aes-gcm-lesson.spec.ts).
- [x] **M3.5 · P0** — ECDSA P-256: signing, verification, hashing, nonce safety, and modified-message failure. Human content review approved. Evidence: [typed lesson](../src/learning/ecdsaLesson.ts), [Web Crypto behavior tests](../src/domain/classicalCrypto.test.ts), and [browser journey](../e2e/ecdsa-lesson.spec.ts).
- [x] **M3.6 · P0** — X25519: agreement, ephemeral keys, forward secrecy, authentication boundary, and KDF requirement. Human content review approved. Evidence: [typed lesson](../src/learning/x25519Lesson.ts), [RFC vector and evidence tests](../src/domain/x25519.test.ts), and [browser journey](../e2e/x25519-lesson.spec.ts).
- [x] **M3.7 · P1** — RSA: modular arithmetic, padding, encryption/signature distinction, sizes, and quantum exposure. Human content review approved. Evidence: [typed lesson](../src/learning/rsaLesson.ts), [Web Crypto behavior tests](../src/domain/rsa.test.ts), and [browser journey](../e2e/rsa-lesson.spec.ts).

**Done when:** Learners can distinguish hashing, encryption, MACs, signatures, KDFs, and key agreement.

## M4 — Post-quantum algorithm path (complete)

**Goal:** Extend the M1 lesson pattern across standardized PQC.

- [x] **M4.1 · P1** — ML-KEM-512 comparison. Human content review approved. Evidence: [FIPS 203 comparison and budget exercise](../src/features/pqc/KemParameterComparison.tsx), [domain tests](../src/domain/kemParameters.test.ts), and [browser coverage](../e2e/kem-parameters.spec.ts).
- [x] **M4.2 · P1** — ML-KEM-1024 comparison. Human content review approved. Evidence: [three-parameter budget exercise](../src/features/pqc/KemParameterComparison.tsx), [category 5 boundary tests](../src/domain/kemParameters.test.ts), and [browser coverage](../e2e/kem-parameters.spec.ts).
- [x] **M4.3 · P0** — ML-DSA-44 lesson. Human content and provider review approved. Evidence: [typed lesson](../src/learning/mlDsa44Lesson.ts), [NIST vector and behavior tests](../src/features/pqc/mlDsaExperiment.test.ts), and [browser coverage](../e2e/ml-dsa-44.spec.ts).
- [x] **M4.4 · P0** — ML-DSA-65 lesson. Human content review approved. Evidence: [shared ML-DSA lessons](../src/learning/mlDsa44Lesson.ts), [NIST vector and behavior tests](../src/features/pqc/mlDsaExperiment.test.ts), and [browser coverage](../e2e/ml-dsa-65.spec.ts).
- [x] **M4.5 · P1** — ML-DSA-87 lesson. Human content review approved. Evidence: [typed content](../src/learning/mlDsa44Lesson.ts), [NIST vector and behavior tests](../src/features/pqc/mlDsaExperiment.test.ts), and [browser coverage](../e2e/ml-dsa-87.spec.ts).
- [x] **M4.6 · P1** — SLH-DSA lesson. Human content and provider review approved. Evidence: [typed lesson](../src/learning/slhDsaLesson.ts), [NIST vector and behavior tests](../src/features/pqc/slhDsaExperiment.test.ts), and [browser coverage](../e2e/slh-dsa.spec.ts).
- [x] **M4.7 · P1** — Lattice intuition module. Human content review approved. Evidence: [optional lattice and noise exercise](../src/features/pqc/LatticeIntuition.tsx), [domain tests](../src/domain/latticeIntuition.test.ts), and [browser coverage](../e2e/lattice-intuition.spec.ts).
- [x] **M4.8 · P1** — Hash-based signature intuition. Human content review approved. Evidence: [toy authentication path](../src/features/pqc/HashTreeIntuition.tsx), [domain tests](../src/domain/hashTreeIntuition.test.ts), and [browser coverage](../e2e/hash-tree-intuition.spec.ts).
- [x] **M4.9 · P0** — Security-category comparison. Human content review approved. Evidence: [reference table and purpose filter](../src/features/pqc/SecurityCategories.tsx), [domain tests](../src/domain/pqcCategories.test.ts), and [browser coverage](../e2e/pqc-categories.spec.ts).
- [x] **M4.10 · P0** — Key, ciphertext, and signature-size comparison. Implemented with an [artifact byte-budget exercise](../src/features/pqc/PqcArtifactComparison.tsx), [domain tests](../src/domain/pqcArtifactSizes.test.ts), and [browser coverage](../e2e/pqc-artifacts.spec.ts). Human content review approved.
- [x] **M4.11 · P1** — Provider interoperability experiments. Implemented with a [local ML-KEM-768 cross-provider check](../scripts/check-kem-interoperability.mjs) and [learner runbook](EXPERIMENT-RUNTIME.md). Human content and provider review approved.
- [x] **M4.12 · P1** — PQC algorithm-selection guide. Human content review approved. Evidence: [interactive shortlist](../src/features/pqc/PqcSelectionGuide.tsx), [constraint tests](../src/domain/pqcShortlist.test.ts), and [browser coverage](../e2e/pqc-selection.spec.ts).

## M5 — Hybrid migration path (complete)

**Goal:** Explain transition without a flag-day replacement.

- [x] **M5.1 · P0** — X25519 and ML-KEM refreshers. Human content review approved. Evidence: [refresher view](../src/features/guided/HybridRefreshers.tsx) and [browser journey](../e2e/hybrid-refreshers.spec.ts).
- [x] **M5.2 · P0** — Hybrid shared-secret combination. Human content review approved. Evidence: [browser Web Crypto exercise](../src/features/guided/HybridCombiner.tsx), [comparison test](../src/domain/hybridCombiner.test.ts), and [browser journey](../e2e/hybrid-combiner.spec.ts).
- [x] **M5.3 · P0** — KDF and transcript binding. Human content review approved. Evidence: [transcript comparison](../src/features/guided/TranscriptBinding.tsx), [domain tests](../src/domain/transcriptBinding.test.ts), and [browser journey](../e2e/transcript-binding.spec.ts).
- [x] **M5.4 · P0** — Authentication in hybrid protocols. Human content review approved. Evidence: [certificate-based scenario exercise](../src/features/guided/HybridAuthentication.tsx), [policy tests](../src/domain/hybridAuthentication.test.ts), and [browser coverage](../e2e/hybrid-authentication.spec.ts).
- [x] **M5.5 · P0** — Downgrade attack simulation. Human content review approved. Evidence: [offline defensive exercise](../src/features/guided/DowngradePrevention.tsx), [policy tests](../src/domain/hybridNegotiation.test.ts), and [browser journey](../e2e/downgrade-prevention.spec.ts).
- [x] **M5.6 · P1** — Compatibility matrix. Human content review approved. Evidence: [client/server matrix](../src/features/guided/HybridCompatibility.tsx), [policy tests](../src/domain/hybridCompatibility.test.ts), and [browser coverage](../e2e/hybrid-compatibility.spec.ts).
- [x] **M5.7 · P1** — Hybrid TLS walkthrough. Human content review approved. Evidence: [step-by-step handshake trace](../src/features/guided/HybridTlsWalkthrough.tsx) and [browser coverage](../e2e/hybrid-tls.spec.ts).
- [x] **M5.8 · P1** — Certificate and handshake-size impact. Human content review approved. Evidence: [interactive payload comparison](../src/features/guided/HandshakeSize.tsx), [byte accounting tests](../src/domain/handshakeSize.test.ts), and [browser coverage](../e2e/handshake-size.spec.ts).
- [x] **M5.9 · P0** — Migration sequencing exercise. Human content review approved. Evidence: [staged rollout exercise](../src/features/guided/HybridMigration.tsx), [domain tests](../src/domain/hybridRollout.test.ts), and [browser coverage](../e2e/hybrid-migration.spec.ts).

## M6 — Quantum threat learning path (complete)

**Goal:** Explain the threat accurately without overstating current capabilities.

- [x] **M6.1 · P0** — Quantum-computing primer. Human review approved. Evidence: [primer](../src/features/guided/QuantumPrimer.tsx), [learner guide](learning/QUANTUM-COMPUTING-PRIMER.md), and [browser coverage](../e2e/quantum-primer.spec.ts).
- [x] **M6.2 · P1** — Small Shor demonstration. Human review approved. Evidence: [toy Shor demonstration](../src/features/guided/ShorDemonstration.tsx), [worked guide](learning/SHOR-ORDER-FINDING.md), and [browser coverage](../e2e/shor-demonstration.spec.ts).
- [x] **M6.3 · P1** — Small Grover demonstration. Human review approved. Evidence: [toy demonstration](../src/features/guided/GroverDemonstration.tsx), [amplitude tests](../src/domain/groverToy.test.ts), [worked guide](learning/GROVER-SEARCH.md), and [browser coverage](../e2e/grover-demonstration.spec.ts).
- [x] **M6.4 · P0** — Symmetric versus asymmetric impact. Human review approved. Evidence: [migration check](../src/features/guided/QuantumImpactComparison.tsx), [learner guide](learning/QUANTUM-CRYPTOGRAPHIC-IMPACT.md), and [browser coverage](../e2e/quantum-impact.spec.ts).
- [x] **M6.5 · P0** — Harvest-now-decrypt-later timeline. Human review approved. Evidence: [interactive timeline](../src/features/guided/HarvestTimeline.tsx), [boundary tests](../src/domain/confidentialityTimeline.test.ts), [learner guide](learning/HARVEST-NOW-DECRYPT-LATER.md), and [browser coverage](../e2e/harvest-timeline.spec.ts).
- [x] **M6.6 · P0** — Mosca inequality calculator. Human review approved. Evidence: [calculator](../src/features/guided/MoscaCalculator.tsx), [arithmetic and input tests](../src/domain/moscaTiming.test.ts), [learner guide](learning/MOSCA-INEQUALITY.md), and [browser coverage](../e2e/mosca-calculator.spec.ts).
- [x] **M6.7 · P0** — Data-lifetime risk exercise. Human review approved. Evidence: [prioritization exercise](../src/features/guided/DataLifetimeRisk.tsx), [learner guide](learning/DATA-LIFETIME-RISK.md), and [browser coverage](../e2e/data-lifetime-risk.spec.ts).
- [x] **M6.8 · P0** — “What this simulation does not prove” module. Human review approved. Evidence: [evidence check](../src/features/guided/SimulationLimits.tsx), [learner guide](learning/QUANTUM-SIMULATION-LIMITS.md), and [browser coverage](../e2e/simulation-limits.spec.ts).
- [x] **M6.9 · P1** — Unexpected algorithm advisory scenario. Human review approved. Evidence: [advisory exercise](../src/features/guided/AlgorithmAdvisory.tsx), [learner guide](learning/ALGORITHM-ADVISORY-SCENARIO.md), and [browser coverage](../e2e/algorithm-advisory.spec.ts).

## M7 — Benchmarking and protocol impact (complete)

**Goal:** Teach cryptographic selection as an engineering trade-off.

- [x] **M7.1 · P0** — Reproducible methodology, warm-up, and repeated measurements. Human review approved. Evidence: [fixed browser method](../src/domain/benchmark.ts), [timing boundary tests](../src/domain/benchmark.test.ts), and [repeat-run browser coverage](../e2e/benchmark-method.spec.ts).
- [x] **M7.2 · P0** — Median and percentile reporting. Human review approved. Evidence: [batch statistics](../src/domain/benchmark.ts), [calculation tests](../src/domain/benchmark.test.ts), and [browser coverage](../e2e/benchmark-method.spec.ts).
- [x] **M7.3 · P0** — Provider and environment metadata. Human review approved. Evidence: [per-run environment snapshot](../src/features/benchmarking/BenchmarkLab.tsx) and [browser coverage](../e2e/benchmark-method.spec.ts).
- [x] **M7.4 · P0** — Key, ciphertext, and signature-size comparisons. Human review approved. Evidence: [workload comparison](../src/features/benchmarking/ArtifactWorkload.tsx), [calculation tests](../src/domain/artifactWorkload.test.ts), and [browser coverage](../e2e/artifact-workload.spec.ts).
- [x] **M7.5 · P1** — TLS, JWT, HTTP-header, and certificate-chain impact. Human review approved. Evidence: [protocol budget comparison](../src/features/benchmarking/ProtocolBudget.tsx), [encoding tests](../src/domain/protocolBudget.test.ts), and [browser coverage](../e2e/protocol-budget.spec.ts).
- [x] **M7.6 · P1** — Throughput and concurrency. Human review approved. Evidence: [comparison UI](../src/features/benchmarking/ThroughputExperiment.tsx), [timing and concurrency tests](../src/domain/throughput.test.ts), and [browser coverage](../e2e/digest-throughput.spec.ts).
- [x] **M7.7 · P0** — Measured versus illustrative labels. Human review approved. Evidence: [benchmark provenance](../src/features/benchmarking/BenchmarkLab.tsx), [runtime guide](EXPERIMENT-RUNTIME.md#browser-benchmarking), and [browser coverage](../e2e/benchmark-provenance.spec.ts).
- [x] **M7.8 · P1** — Benchmark interpretation guide. Human review approved. Evidence: [learner guide](learning/BENCHMARK-INTERPRETATION.md), [in-lab example](../src/features/benchmarking/BenchmarkInterpretation.tsx), and [browser coverage](../e2e/benchmark-interpretation.spec.ts).

## M8 — Crypto-agility learning path (complete)

**Goal:** Demonstrate that algorithm replacement is a lifecycle and architecture problem.

- [x] **M8.1 · P0** — Policy-profile tutorial and provider selection. Human content review approved. Evidence: [synthetic provider selector](../src/features/agility/ProviderTutorial.tsx), [domain tests](../src/domain/providerSelection.test.ts), and [browser coverage](../e2e/provider-selection.spec.ts).
- [x] **M8.2 · P0** — Key rotation and versioned formats. Human content review approved. Evidence: [synthetic versioned-record exercise](../src/features/agility/KeyRotation.tsx), [domain tests](../src/domain/rotationModel.test.ts), and [browser coverage](../e2e/key-rotation.spec.ts).
- [x] **M8.3 · P0** — Backward compatibility and dual-read/write migration. Human content review approved. Evidence: [migration matrix](../src/features/agility/FormatMigration.tsx), [domain tests](../src/domain/formatMigration.test.ts), and [browser coverage](../e2e/format-migration.spec.ts).
- [x] **M8.4 · P0** — Downgrade prevention. Human content review approved. Evidence: [offline read-policy exercise](../src/features/agility/RecordDowngrade.tsx), [domain tests](../src/domain/recordReadPolicy.test.ts), and [browser coverage](../e2e/record-downgrade.spec.ts).
- [x] **M8.5 · P0** — Service compatibility testing. Human content review approved. Evidence: [simulated compatibility gate](../src/features/agility/ServiceCompatibility.tsx), [domain tests](../src/domain/serviceCompatibility.test.ts), and [browser coverage](../e2e/service-compatibility.spec.ts).
- [x] **M8.6 · P1** — Failed migration recovery. Human content review approved. Evidence: [synthetic recovery scenario](../src/features/agility/MigrationRecovery.tsx), [domain tests](../src/domain/migrationRecovery.test.ts), and [browser coverage](../e2e/migration-recovery.spec.ts).
- [x] **M8.7 · P0** — Second Crypto Storm exercise. Human content review approved. Evidence: [synthetic advisory capstone](../src/features/agility/CryptoStorm.tsx) and [browser coverage](../e2e/crypto-storm.spec.ts).
- [x] **M8.8 · P1** — Architecture decision and migration retrospective. Human content review approved. Evidence: [downloadable decision record](../src/features/agility/MigrationRetrospective.tsx) and [browser coverage](../e2e/crypto-storm.spec.ts).

## M9 — Discovery and CBOM learning path (complete)

**Goal:** Teach how organizations discover and manage their cryptographic estate.

- [x] **M9.1 · P0** — Cryptographic asset taxonomy. Human review approved. Evidence: [classification exercise](../src/features/discovery/AssetTaxonomy.tsx), [learner guide](learning/CRYPTOGRAPHIC-ASSET-TAXONOMY.md), and [browser coverage](../e2e/asset-taxonomy.spec.ts).
- [x] **M9.2 · P0** — Source-scanning walkthrough and hard-coded algorithm discovery. Human review approved. Evidence: [walkthrough](../src/features/discovery/SourceScanWalkthrough.tsx), [matching tests](../src/domain/sourceScan.test.ts), [learner guide](learning/CRYPTOGRAPHIC-SOURCE-SCAN.md), and [browser coverage](../e2e/source-scan-walkthrough.spec.ts).
- [x] **M9.3 · P1** — Certificate and TLS discovery. Human review approved. Evidence: [walkthrough](../src/features/discovery/TlsDiscoveryWalkthrough.tsx), [policy comparison tests](../src/domain/tlsDiscovery.test.ts), [learner guide](learning/CERTIFICATE-AND-TLS-DISCOVERY.md), and [browser coverage](../e2e/tls-discovery.spec.ts).
- [x] **M9.4 · P1** — Transitive cryptographic dependencies. Human review approved. Evidence: [walkthrough](../src/features/discovery/DependencyWalkthrough.tsx), [path tests](../src/domain/dependencyPath.test.ts), [learner guide](learning/TRANSITIVE-CRYPTOGRAPHIC-DEPENDENCIES.md), and [browser coverage](../e2e/dependency-walkthrough.spec.ts).
- [x] **M9.5 · P0** — Evidence confidence and false positives. Human review approved. Evidence: [review exercise](../src/features/discovery/EvidenceConfidence.tsx), [learner guide](learning/DISCOVERY-EVIDENCE-CONFIDENCE.md), and [browser coverage](../e2e/evidence-confidence.spec.ts).
- [x] **M9.6 · P0** — CycloneDX CBOM generation and inspector. Human review approved. Evidence: [inspector](../src/features/discovery/CbomInspector.tsx), [mapping tests](../src/domain/cbom.test.ts), [learner guide](learning/GENERATE-AND-INSPECT-CBOM.md), and [download coverage](../e2e/cbom-inspector.spec.ts).
- [x] **M9.7 · P1** — Dependency graph. Human review approved. Evidence: [interactive graph](../src/features/discovery/DependencyGraph.tsx), [existing path tests](../src/domain/dependencyPath.test.ts), [learner guide](learning/CRYPTOGRAPHIC-DEPENDENCY-GRAPH.md), and [browser coverage](../e2e/dependency-graph.spec.ts).
- [x] **M9.8 · P0** — Risk prioritization and migration backlog. Human review approved. Evidence: [backlog exercise](../src/features/discovery/MigrationBacklog.tsx), [ranking tests](../src/domain/migrationBacklog.test.ts), [learner guide](learning/PRIORITIZE-CRYPTOGRAPHIC-MIGRATION.md), and [browser and export coverage](../e2e/migration-backlog.spec.ts).

## M10 — AI-assisted remediation path (complete)

**Goal:** Teach governed AI use in cryptographic engineering.

- [x] **M10.1 · P0** — Verified result versus hypothesis. Human review approved. Evidence: [AI draft exercise](../src/features/guided/DraftEvidenceReview.tsx), [learner guide](learning/VERIFY-AI-DRAFT-CLAIMS.md), and [browser coverage](../e2e/draft-evidence-review.spec.ts).
- [x] **M10.2 · P0** — Deterministic tool use. Human review approved. Evidence: [lookup lab](../src/features/guided/DeterministicLookup.tsx), [lookup contract tests](../src/domain/cbomLookup.test.ts), [learner guide](learning/DETERMINISTIC-EVIDENCE-TOOLS.md), and [browser replay coverage](../e2e/deterministic-lookup.spec.ts).
- [x] **M10.3 · P1** — Educational weakened-cipher investigation. Human review approved. Evidence: [investigation](../src/features/guided/WeakenedCipherInvestigation.tsx), [pattern check tests](../src/domain/repeatedBlocks.test.ts), [learner guide](learning/WEAKENED-CIPHER-INVESTIGATION.md), and [browser coverage](../e2e/weakened-cipher-investigation.spec.ts).
- [x] **M10.4 · P0** — CBOM risk explanation and migration recommendations. Human review approved. Evidence: [recommendation review](../src/features/guided/CbomRiskReview.tsx), [learner guide](learning/CBOM-MIGRATION-RECOMMENDATIONS.md), and [browser coverage](../e2e/cbom-risk-review.spec.ts).
- [x] **M10.5 · P0** — Proposed changes, generated tests, and verification. Human review approved. Evidence: [proposal lab](../src/features/guided/VerifyTlsProposal.tsx), [verification tests](../src/domain/tlsProposalVerification.test.ts), [learner guide](learning/VERIFY-PROPOSED-CHANGES.md), and [browser coverage](../e2e/verify-tls-proposal.spec.ts).
- [x] **M10.6 · P0** — Human approval gate and audit trail. Human review approved. Evidence: [approval workflow](../src/domain/tlsProposalWorkflow.ts), [transition tests](../src/domain/tlsProposalWorkflow.test.ts), [learner guide](learning/HUMAN-APPROVAL-AND-AUDIT.md), and [browser coverage](../e2e/tls-approval.spec.ts).
- [x] **M10.7 · P0** — Prompt-injection and untrusted-source exercise. Human review approved. Evidence: [source review](../src/features/guided/UntrustedSourceReview.tsx), [boundary test](../src/domain/sourceEvidence.test.ts), [learner guide](learning/REVIEW-UNTRUSTED-SOURCES.md), and [browser coverage](../e2e/untrusted-source-review.spec.ts).
- [x] **M10.8 · P1** — Agent limitations knowledge check. Human review approved. Evidence: [knowledge check](../src/features/guided/AgentLimitationsCheck.tsx), [learner guide](learning/AGENT-LIMITATIONS-CHECK.md), and [browser coverage](../e2e/agent-limitations-check.spec.ts).

## M11 — Learning paths, navigation, and glossary (complete)

**Goal:** Make the accumulated content easy to discover and complete.

- [x] **M11.1 · P0** — Beginner path. Human review approved. Evidence: [ordered path](../src/features/overview/LearningPaths.tsx), [learner guide](learning/BEGINNER-PATH.md), and [browser navigation coverage](../e2e/beginner-path.spec.ts).
- [x] **M11.2 · P1** — Software-engineer path. Human review approved. Evidence: [ordered path](../src/features/overview/LearningPaths.tsx), [learner guide](learning/SOFTWARE-ENGINEER-PATH.md), and [browser coverage](../e2e/software-engineer-path.spec.ts).
- [x] **M11.3 · P1** — Security-engineer path. Human review approved. Evidence: [ordered path](../src/features/overview/LearningPaths.tsx), [learner guide](learning/SECURITY-ENGINEER-PATH.md), and [browser coverage](../e2e/security-engineer-path.spec.ts).
- [x] **M11.4 · P1** — Enterprise-architect path. Human review approved. Evidence: [ordered path](../src/features/overview/LearningPaths.tsx), [learner guide](learning/ENTERPRISE-ARCHITECT-PATH.md), and [browser coverage](../e2e/enterprise-architect-path.spec.ts).
- [x] **M11.5 · P0** — Post-quantum migration path. Human review approved. Evidence: [ordered path](../src/features/overview/LearningPaths.tsx), [learner guide](learning/POST-QUANTUM-MIGRATION-PATH.md), and [browser coverage](../e2e/post-quantum-migration-path.spec.ts).
- [x] **M11.6 · P1** — AI and discovery path. Human review approved. Evidence: [ordered path](../src/features/overview/LearningPaths.tsx), [learner guide](learning/AI-AND-DISCOVERY-PATH.md), and [browser coverage](../e2e/ai-discovery-path.spec.ts).
- [x] **M11.7 · P0** — Searchable algorithm catalogue. Human review approved. Evidence: [catalogue UI](../src/features/overview/AlgorithmCatalogue.tsx), [search tests](../src/domain/algorithmCatalogue.test.ts), [learner guide](learning/ALGORITHM-CATALOGUE.md), and [browser coverage](../e2e/algorithm-catalogue.spec.ts).
- [x] **M11.8 · P0** — Searchable, keyboard-accessible glossary. Human review approved. Evidence: [glossary UI](../src/features/overview/CryptoGlossary.tsx), [search tests](../src/domain/glossary.test.ts), [learner guide](learning/CRYPTOGRAPHY-GLOSSARY.md), and [keyboard browser coverage](../e2e/crypto-glossary.spec.ts).
- [x] **M11.9 · P1** — Bookmarks, estimated-time summaries, and progress dashboard. Human review approved. Evidence: [dashboard and bookmarks](../src/features/overview/LearningPaths.tsx), [storage tests](../src/learning/pathBookmarks.test.ts), [progress tests](../src/learning/progressSummary.test.ts), [learner guide](learning/LEARNING-DASHBOARD.md), and [browser coverage](../e2e/learning-dashboard.spec.ts).

## M12 — Written learning guides (complete)

**Goal:** Keep the learning journey useful without running the application.

- [x] **M12.1 · P0** — `START-HERE.md`. Human review approved. Evidence: [start guide](learning/START-HERE.md), [README entry point](../README.md), and [learning guide index](learning/README.md).
- [x] **M12.2 · P0** — `CRYPTOGRAPHY-FUNDAMENTALS.md`. Human review approved. Evidence: [fundamentals guide](learning/CRYPTOGRAPHY-FUNDAMENTALS.md), [HMAC known-answer test](../src/domain/hmac.test.ts), and [guide index](learning/README.md).
- [x] **M12.3 · P0** — `POST-QUANTUM-PRIMER.md`. Human review approved. Evidence: [post-quantum primer](learning/POST-QUANTUM-PRIMER.md), [standards and worked scenario](learning/POST-QUANTUM-PRIMER.md#match-the-standard-to-the-role), and [guide index](learning/README.md).
- [x] **M12.4 · P0** — `ML-KEM-WALKTHROUGH.md`. Human review approved. Evidence: [walkthrough](learning/ML-KEM-WALKTHROUGH.md), [actual browser journey](../e2e/ml-kem-lesson.spec.ts), and [provider evidence](../server/experimentService.ts).
- [x] **M12.5 · P1** — `HYBRID-MIGRATION.md`. Human review approved. Evidence: [hybrid migration guide](learning/HYBRID-MIGRATION.md), [compatibility journey](../e2e/hybrid-compatibility.spec.ts), and [rollout journey](../e2e/hybrid-migration.spec.ts).
- [x] **M12.6 · P1** — `CRYPTO-AGILITY.md`. Human review approved. Evidence: [crypto-agility guide](learning/CRYPTO-AGILITY.md), [format migration journey](../e2e/format-migration.spec.ts), and [recovery journey](../e2e/migration-recovery.spec.ts).
- [x] **M12.7 · P1** — `CBOM-AND-DISCOVERY.md`. Human review approved. Evidence: [discovery guide](learning/CBOM-AND-DISCOVERY.md), [export journey](../e2e/cbom-inspector.spec.ts), and [prioritization journey](../e2e/migration-backlog.spec.ts).
- [x] **M12.8 · P1** — `BENCHMARKING-GUIDE.md`. Human review approved. Evidence: [benchmark guide](learning/BENCHMARKING-GUIDE.md), [throughput journey](../e2e/digest-throughput.spec.ts), and [protocol-budget journey](../e2e/protocol-budget.spec.ts).
- [x] **M12.9 · P1** — `THREAT-MODELLING.md`. Human review approved. Evidence: [threat modelling guide](learning/THREAT-MODELLING.md), [authentication journey](../e2e/hybrid-authentication.spec.ts), and [confidentiality timeline journey](../e2e/harvest-timeline.spec.ts).
- [x] **M12.10 · P1** — `AI-ASSISTED-REMEDIATION.md`. Human review approved. Evidence: [remediation guide](learning/AI-ASSISTED-REMEDIATION.md), [proposal verification journey](../e2e/verify-tls-proposal.spec.ts), and [approval journey](../e2e/tls-approval.spec.ts).
- [x] **M12.11 · P0** — `GLOSSARY.md`. Human review approved. Evidence: [offline glossary](learning/GLOSSARY.md), [guide index](learning/README.md), and [searchable glossary guide](learning/CRYPTOGRAPHY-GLOSSARY.md).

Each guide includes audience, prerequisites, objectives, time, concepts, hands-on steps, misconceptions, review questions, primary references, and the next guide.

---

## Cross-cutting requirements

These are acceptance requirements for every milestone rather than separate future work:

- **Accessibility:** keyboard completion, focus visibility, screen-reader labels, non-color status, reduced motion, chart alternatives, and automated checks.
- **Content quality:** primary sources, claim provenance, review dates, consistent terminology, simulation boundaries, and no unsupported security claims.
- **Learner privacy:** local-only progress by default, no account, export/delete support, synthetic data, and no certification claims.
- **Engineering quality:** typed content, validation, unit/integration/Playwright coverage, link checks, mobile verification, no console warnings, and CI enforcement.

## Delivery order

1. M1 — Gold-standard ML-KEM lesson
2. M2 — Learning platform foundation
3. M3 — Classical foundations
4. M5 — Hybrid migration
5. M8 — Crypto-agility
6. M4 — Remaining PQC algorithms
7. M7 — Benchmarking
8. M6 — Quantum threats
9. M9 — Discovery and CBOM
10. M10 — AI remediation
11. M11 — Navigation and glossary
12. M12 — Written guides

## Backlog maintenance checklist

When completing an item:

1. Change `[ ]` or `[-]` to `[x]`.
2. Add a short evidence link to the implementation, test, or guide.
3. Confirm the item's acceptance criteria.
4. Update the active milestone and immediate sprint if needed.
5. Record scope or sequencing decisions in the relevant architecture documentation.
