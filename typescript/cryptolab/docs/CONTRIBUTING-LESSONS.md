# Contributing CryptoLab lessons

CryptoLab lessons teach cryptographic reasoning through repeatable evidence, not feature tours. This guide is the authoring contract for people and coding agents.

## Before authoring

1. Select one stable item from the [learning backlog](LEARNING-BACKLOG.md) and confirm its dependencies.
2. Read [AGENTS.md](../AGENTS.md), the relevant [ADRs](decisions/README.md), and the runtime/security documentation.
3. Write the learner outcome, audience, prerequisites, misconceptions, acceptance criteria, and required primary sources before UI code.
4. Identify which claims are standard-defined, measured, derived, illustrative, or hypothetical.

Use synthetic messages and identities. Never paste credentials, production data, private keys, shared secrets, or learner content into a lesson, fixture, screenshot, log, or test output.

## Required learning sequence

A complete lesson follows **Learn → Predict → Run → Inspect → Challenge → Check → Continue**.

| Activity | Learner purpose | Authoring requirement |
| --- | --- | --- |
| Learn | Build the mental model | Short explanation, misconceptions, and auditable claims |
| Predict | Commit to an expectation | Ask before revealing results; explain each option |
| Run | Observe behavior | Identify real versus simulated execution and provider |
| Inspect | Read the evidence | Explain artifacts, protection needs, sizes, and provenance |
| Challenge | Explore failure safely | Classify mathematical, protocol, or policy failure and provide reset |
| Check | Test understanding | Explain correct and incorrect answers; allow retry |
| Continue | Connect concepts | Name the next lesson and why it follows |

Optional mathematical and enterprise depth must not block the main journey. A learner must be able to complete every interaction by keyboard, understand state without color, use reduced motion, and access a textual equivalent for every diagram.

## Typed content

The [PQC selection guide](../src/features/pqc/PqcSelectionGuide.tsx) in **Post-Quantum → Continue** shortlists the lab’s parameter sets by operation, minimum claimed category, and modeled public-artifact subtotal. After shortlisting, verify protocol support and encodings, run the [interoperability exercise](EXPERIMENT-RUNTIME.md#ml-kem-768-interoperability-exercise) where applicable, and measure actual wire size and performance.

The [PQC artifact comparison](../src/features/pqc/PqcArtifactComparison.tsx) separates specification lengths from an illustrative exchange subtotal. Learners vary the KEM, signing set, and whether the verifier already holds a trusted key. The calculation excludes certificates and protocol framing.

The [security-category comparison](../src/features/pqc/SecurityCategories.tsx) cites NIST reference problems and FIPS parameter claims. Its local filter models a minimum category and a required purpose. SLH-DSA variants are grouped by category. The exercise leaves protocol compatibility and artifact sizes to separate checks.

The [hash-tree intuition exercise](../src/features/pqc/HashTreeIntuition.tsx) uses public labels and browser SHA-256 to reconstruct a four-leaf tree root. It distinguishes authenticating a path against a trusted root from verifying a signature. The toy tree omits signing keys, address-aware hashing, and the SLH-DSA hypertree.

The [lattice intuition exercise](../src/features/pqc/LatticeIntuition.tsx) uses editable integer basis weights and a separate toy modular system. The examples expose their complete arithmetic and identify which real Module-LWE properties they omit.

The [SLH-DSA lesson](../src/learning/slhDsaLesson.ts) compares hash-based signatures with ML-DSA. It loads the educational Noble provider on demand and exposes only artifact lengths and verification outcomes. The [provider tests](../src/features/pqc/slhDsaExperiment.test.ts) check a published [NIST ACVP key-generation case](https://github.com/usnistgov/ACVP-Server/blob/v1.1.0.38/gen-val/json-files/SLH-DSA-keyGen-FIPS205/internalProjection.json).

ML-DSA-87 shares the signing and verification workflow used by ML-DSA-44 and ML-DSA-65. Its category 5 exercise compares a synthetic signature budget with FIPS 204 artifact lengths. The provider tests include a published ACVP key-generation case for each of the three sets.

The ML-DSA-65 lesson uses the same on-demand Noble experiment and renderer as ML-DSA-44. It compares claimed categories and public artifact lengths, and saves progress independently. The [provider tests](../src/features/pqc/mlDsaExperiment.test.ts) cover both parameters using published ACVP key-generation cases.

The [ML-DSA-44 lesson](../src/learning/mlDsa44Lesson.ts) uses the shared experiment renderer. The browser loads Noble on demand and exposes only public lengths and verification outcomes. The exercise clears its private key buffer after each run. The provider does not claim constant-time execution. The [provider test](../src/features/pqc/mlDsaExperiment.test.ts) checks the public-key digest for a published [NIST ACVP vector](https://github.com/usnistgov/ACVP-Server/blob/v1.1.0.38/gen-val/json-files/ML-DSA-keyGen-FIPS204/internalProjection.json).

The [ML-KEM comparison](../src/features/pqc/KemParameterComparison.tsx) includes the category 5 ML-KEM-1024 parameter set. Its 3136-byte public subtotal is the encapsulation key plus the ciphertext. The category 5 budget exercise excludes protocol framing and leaves the live ML-KEM-768 provider unchanged.

The ML-KEM lesson’s Continue section contains a [parameter comparison](../src/features/pqc/KemParameterComparison.tsx). Artifact sizes and claimed security categories come from FIPS 203. The local exercise sums only public artifacts and filters them against synthetic constraints. It does not measure runtime performance or change the real ML-KEM-768 provider.

After Second Crypto Storm, the [migration retrospective](../src/features/agility/MigrationRetrospective.tsx) assembles a proposed learning ADR from the recorded decisions. Learners choose a follow-up with an owner and revisit condition. The Markdown download is assembled locally using synthetic content.

The [Second Crypto Storm capstone](../src/features/agility/CryptoStorm.tsx) models a synthetic advisory after a prior migration. The learner records decisions about service exposure, compliant provider selection, historical-read verification, and a monitored pilot. Progress is session-local and resettable.

The [failed migration recovery exercise](../src/features/agility/MigrationRecovery.tsx) starts after v2-only writes already exist. The learner pauses writes, rules out recovery configurations that strand data or bypass policy, and verifies historical and recent reads before limited resumption. All incident evidence is synthetic.

The [service compatibility exercise](../src/features/agility/ServiceCompatibility.tsx) models a pre-rollout gate using synthetic service contracts. It reports key establishment, signature verification, and historical reads independently. Profile or fixture changes invalidate the previous evidence and require another run.

The [record downgrade exercise](../src/features/agility/RecordDowngrade.tsx) distinguishes authoritative absence from authentication failure. It models a minimum record version obtained from trusted state and permits a legacy read only when the current copy is absent, policy allows v1, and the legacy copy authenticates.

The [dual-read/write migration exercise](../src/features/agility/FormatMigration.tsx) uses synthetic snapshots to contrast historical records and new writes across baseline, reader upgrade, dual-write bridge, and verified cutover. It assumes intact copies and makes the backfill and legacy-reader retirement requirements visible.

The [key rotation exercise](../src/features/agility/KeyRotation.tsx) treats format version and key ID as independent metadata. It models a reader with both format versions available and lets learners simulate unavailable historical keys. The model uses trusted fixtures. A real encrypted format must validate its header and authenticate metadata as dictated by its protocol.

The [provider selection tutorial](../src/features/agility/ProviderTutorial.tsx) reuses the Crypto-Agility policy profiles with a synthetic registry. The selector checks availability and both capabilities before applying provider preference. It leaves runtime provider configuration untouched.

The [hybrid migration exercise](../src/features/guided/HybridMigration.tsx) uses a synthetic rollout to connect compatibility evidence with piloting, rollback, retest, and cohort expansion. Its scripted failure gate holds the rollout until the learner restores the last approved configuration without weakening existing policy.

The [handshake payload comparison](../src/features/guided/HandshakeSize.tsx) separates source-defined share sizes from illustrative authentication payloads. Each fixture leaves the certificate and signature sizes equal across both modes so the derived difference isolates key shares. The model excludes wire overhead and makes no packet-count estimates.

The [hybrid TLS walkthrough](../src/features/guided/HybridTlsWalkthrough.tsx) traces a certificate-based full handshake with server authentication. Its stages distinguish on-wire shares from locally derived material and separate CertificateVerify from Finished. It uses an illustrative trace based on RFC 8446 and the pinned IETF hybrid TLS draft.

The [hybrid compatibility matrix](../src/features/guided/HybridCompatibility.tsx) compares synthetic peer capabilities with hybrid-required and fallback-permitted policies. It assumes verification succeeds, prefers hybrid when both peers offer it, and distinguishes no shared group from a policy rejection. It does not track deployed product support.

The [downgrade prevention exercise](../src/features/guided/DowngradePrevention.tsx) compares recorded negotiation outcomes against two client policies. A failed transcript check causes rejection regardless of policy. A verified classical choice still requires explicit compatibility permission. The exercise evaluates offline fixtures.

The [hybrid authentication exercise](../src/features/guided/HybridAuthentication.tsx) uses synthetic check outcomes to distinguish certificate trust and service identity, CertificateVerify, and Finished. It models a certificate-based TLS 1.3 handshake and does not perform a connection or validate real certificates.

The [transcript-binding exercise](../src/features/guided/TranscriptBinding.tsx) holds combined input material fixed and varies only the ordered synthetic transcript. It passes the SHA-256 transcript hash as part of the HKDF context and exposes only equality. The exercise uses a JSON message list and does not implement the TLS 1.3 key schedule.

The [hybrid combiner exercise](../src/features/guided/HybridCombiner.tsx) feeds fixed, public fixtures to the existing HKDF wrapper. It labels the fixtures as illustrative and the equality results as measured. It keeps the derived output internal. The exercise demonstrates sensitivity to each input and to ordering. It leaves the TLS key schedule, authentication, and transcript binding to later items.

The Hybrid Crypto lab includes [short X25519 and ML-KEM refreshers](../src/features/guided/HybridRefreshers.tsx). They supplement the full lessons with a public-artifact check and link to existing experiments. The refresher itself does not combine or derive keys.

The [RSA lesson](../src/learning/rsaLesson.ts) uses separate Web Crypto keys for OAEP and PSS. The evidence view exposes lengths and verification outcomes while keeping key material inside the experiment.

The [X25519 lesson](../src/learning/x25519Lesson.ts) demonstrates local key agreement and context-bound HKDF. Evidence is limited to public keys, shared material length, and equality results. The demo does not implement a network handshake. The [RFC 7748 test](../src/domain/x25519.test.ts) also checks a published known answer.

The [ECDSA P-256 lesson](../src/learning/ecdsaLesson.ts) reuses the browser signing experiment. Its evidence includes the signature and verification outcomes for the original and edited messages. The provider retains the private key and manages the per-message signing secret internally.

The [AES-256-GCM lesson](../src/learning/aesGcmLesson.ts) uses a fresh browser key for each run. Its inspector separates the public nonce, ciphertext, tag, and associated data. Its challenge independently modifies ciphertext, tag, and associated data and reports each verification outcome.

The [HKDF lesson](../src/learning/hkdfLesson.ts) uses the shared classical renderer to compare deterministic repeat, salt, and context cases. Its evidence includes equality results and the requested output length. Derived bytes stay within the browser experiment module. The [known-answer test](../src/domain/hkdf.test.ts) checks the public RFC 5869 fixture.

Open **Classical Crypto** and expand either guided lesson. The [SHA-256 definition](../src/learning/sha256Lesson.ts) and [HMAC definition](../src/learning/hmacLesson.ts) own the sequence, prompts, feedback, and citations. The [shared classical lesson view](../src/components/ExperimentLesson.tsx) renders the activities and experiment evidence. Only progress survives reload. HMAC uses public RFC 4231 fixtures and Web Crypto verification for the original payload, an edit, and a different key.

Use the shared [lesson shell](../src/components/LessonShell.tsx) for navigation, completion, and depth controls. The [learning UI](../src/components/LearningUi.tsx) provides the common activity presentation. Keep cryptographic experiments and scenario-specific state in the feature that owns the lesson.

The ML-KEM Continue section offers a JSON download of the learner’s progress. Reset progress removes the browser’s saved record. Previously downloaded files remain on the learner’s device.

Lesson definitions must parse with `lessonSchema` in `src/learning/schema.ts`. Use stable kebab-case IDs; IDs become persistence and deep-link contracts, so do not rename them casually. Do not add lesson-only object shapes when a shared activity can represent the behavior.

Every lesson supplies:

- audience, prerequisites, objectives, duration, misconceptions, and review date;
- references and claim-level provenance;
- unique lesson, section, activity, objective, claim, and reference IDs;
- at least one section and activity;
- a valid choice for each prediction and knowledge check;
- a next lesson through the continue activity.

Schema changes require tests, documentation, migration consideration, and an ADR update or replacement.

Use `nextLessonId` for the Continue activity and `refresherLessonId` for prerequisites with a refresher. Use the canonical lesson ID from the [algorithm catalogue](../src/domain/algorithmCatalogue.ts). Register destinations for standalone concepts alongside the catalogue and verify that a direct visit displays the linked content. The [shared recommendations panel](../src/components/LessonRecommendations.tsx) displays the typed next activity, linked prerequisites, and primary references. Keep claim-level citations beside the claims in Learn.

For example, HMAC uses `nextLessonId: "hkdf-sha-256"` to recommend HKDF and `refresherLessonId: "sha-256"` for its SHA-256 prerequisite. Put exported definitions in files ending in `Lesson.ts` so the lesson link test discovers them. An unresolved next lesson displays as plain text, and an unresolved refresher is omitted. In Continue, confirm each expected link is clickable, press Enter to follow it, and check that the intended content opens and receives focus when the URL targets a section.

Use the shared `ChallengeActivity` for the run control, prerequisites, case selection when needed, and feedback. The lesson owns its evidence and decides when a new experiment or selected case clears the previous outcome.

Author each knowledge check as a typed `check` activity with stable choice IDs and an explanation for each choice. The shared renderer records attempts and uses the same stored answer IDs for feedback and scoring. Preserve existing question and choice IDs so saved answers remain usable.

Use `GlossaryTerm` with the canonical term name when a learner needs a definition without leaving the lesson. Add or update the definition in the shared glossary.

## Evidence and citations

Prefer standards bodies, RFCs, official provider/runtime documentation, and original research. Blogs may clarify a concept but cannot be the sole authority for a standard or security claim.

| Provenance | Use for | Required context |
| --- | --- | --- |
| `standard-defined` | Parameters or behavior specified by a standard | At least one primary reference |
| `measured` | Locally observed duration, size, or outcome | Provider and environment |
| `derived` | A conclusion calculated from cited inputs | Source references and derivation in prose |
| `illustrative` | Deliberately invented teaching values | Explicitly label as illustrative |
| `hypothetical` | Threat or migration scenario | Explicitly label assumptions |

Do not imply equivalent security from key size, universal performance from browser timing, authentication from a KEM, or real-world quantum capability from a toy simulation. Record the date a source was accessed and the date the lesson was reviewed.

## Review and verification

Add schema tests for valid content and each new validation rule. Match implementation tests to their layer: domain rules use unit tests, provider behavior uses provider contracts, APIs use Fastify injection, React interactions use Testing Library, and complete learner journeys use Playwright.

Run:

```bash
npm run verify
npm run verify:full
```

Before marking a backlog item complete, add evidence links beside the item and obtain human review for security claims, mathematics, new providers, secret handling, dependencies, and standard-defined claims. Completion requires current documentation, passing accessibility/security checks, and no unsupported claim.
