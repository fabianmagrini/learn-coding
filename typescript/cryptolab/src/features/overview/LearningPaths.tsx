import { useEffect, useState } from "react";
import { createPathBookmarkStore } from "../../learning/pathBookmarks";
import { LessonProgressSummary } from "./LessonProgressSummary";
import { aesGcmLesson } from "../../learning/aesGcmLesson";
import { ecdsaLesson } from "../../learning/ecdsaLesson";
import { hkdfLesson } from "../../learning/hkdfLesson";
import { mlKemLesson } from "../../learning/mlKemLesson";
import { sha256Lesson } from "../../learning/sha256Lesson";

const beginnerSteps = [
  {
    title: "Hash a message with SHA-256",
    href: "/labs/classical#sha-256-lesson",
    minutes: sha256Lesson.estimatedMinutes,
    outcome: "Compare digests for identical and edited messages.",
  },
  {
    title: "Try authenticated encryption",
    href: "/labs/classical#aes-gcm-lesson",
    minutes: aesGcmLesson.estimatedMinutes,
    outcome:
      "Encrypt and recover a sample message, then see a modified record rejected.",
  },
  {
    title: "Verify a digital signature",
    href: "/labs/classical#ecdsa-lesson",
    minutes: ecdsaLesson.estimatedMinutes,
    outcome:
      "Use a public key to verify a signature and compare what happens after an edit.",
  },
  {
    title: "Establish a shared secret with ML-KEM",
    href: "/labs/pqc",
    minutes: mlKemLesson.estimatedMinutes,
    outcome:
      "Trace how two parties establish shared key material with a post-quantum mechanism.",
  },
] as const;

const engineerSteps = [
  {
    title: "Separate derived keys with HKDF context",
    href: "/labs/classical#hkdf-lesson",
    minutes: hkdfLesson.estimatedMinutes,
    outcome: "Compare how labels and salt affect derived outputs.",
  },
  {
    title: "Bind derived keys to a handshake transcript",
    href: "/labs/hybrid#transcript-binding",
    minutes: 5,
    outcome:
      "Keep input material fixed and see how an edited or reordered transcript affects derived output.",
  },
  {
    title: "Plan a migration that preserves existing readers",
    href: "/labs/agility#format-migration",
    minutes: 10,
    outcome:
      "Compare reader compatibility before the rollout, during dual-write, and after cutover.",
  },
  {
    title: "Measure sequential and concurrent digest throughput",
    href: "/labs/benchmark#digest-throughput",
    minutes: 10,
    outcome:
      "Compare equal workloads and explain what a local throughput result can establish.",
  },
] as const;

const securitySteps = [
  {
    title: "Compare a TLS observation with policy",
    href: "/labs/discovery#tls-discovery",
    minutes: 5,
    outcome:
      "Separate an observed mismatch from a session with missing evidence.",
  },
  {
    title: "Assess confidence in a discovery finding",
    href: "/labs/discovery#evidence-confidence",
    minutes: 5,
    outcome:
      "Decide whether the evidence supports the finding or needs corroboration.",
  },
  {
    title: "Scope a fictional algorithm advisory",
    href: "/labs/threat#algorithm-advisory",
    minutes: 5,
    outcome:
      "Trace which service matches the advisory and reassess its migration plan.",
  },
  {
    title: "Verify and approve a proposed policy change",
    href: "/labs/ai#verify-tls-proposal",
    minutes: 10,
    outcome:
      "Run acceptance tests and use the audit trail to trace human approval.",
  },
] as const;

const architectSteps = [
  {
    title: "Turn discovery evidence into a migration backlog",
    href: "/labs/discovery#discovery-migration-backlog",
    minutes: 5,
    outcome:
      "Rank confirmed work and assign unresolved findings a verification owner.",
  },
  {
    title: "Review protocol byte budgets",
    href: "/labs/benchmark#protocol-budget",
    minutes: 10,
    outcome:
      "Compare modeled TLS and token costs and identify which deployment limits to verify.",
  },
  {
    title: "Design a staged hybrid rollout",
    href: "/labs/hybrid#hybrid-migration",
    minutes: 10,
    outcome:
      "Use compatibility and recovery checks to decide when to advance a cohort.",
  },
  {
    title: "Record an architecture decision after a migration incident",
    href: "/labs/agility#crypto-storm",
    minutes: 10,
    outcome:
      "Complete the advisory scenario and assemble a decision record with a follow-up owner and revisit condition.",
  },
] as const;

const migrationSteps = [
  {
    title: "Estimate a migration planning margin",
    href: "/labs/threat#mosca-calculator",
    minutes: 5,
    outcome:
      "Compare data lifetime and migration lead time with a hypothetical threat horizon.",
  },
  {
    title: "Follow an ML-KEM key establishment",
    href: "/labs/pqc",
    minutes: mlKemLesson.estimatedMinutes,
    outcome:
      "Inspect public artifacts and distinguish shared key material from peer authentication.",
  },
  {
    title: "Trace a hybrid TLS handshake",
    href: "/labs/hybrid#hybrid-tls",
    minutes: 10,
    outcome:
      "Identify how the hybrid key share, certificate authentication, and handshake checks fit together.",
  },
  {
    title: "Check classical and hybrid peer compatibility",
    href: "/labs/hybrid#hybrid-compatibility",
    minutes: 10,
    outcome:
      "Compare a hybrid requirement with a policy that permits classical fallback.",
  },
  {
    title: "Recover after a format migration fails",
    href: "/labs/agility#migration-recovery",
    minutes: 10,
    outcome:
      "Restore authorized reads and retest recent records before resuming writes.",
  },
] as const;

const aiDiscoverySteps = [
  {
    title: "Trace a cryptographic finding to source code",
    href: "/labs/discovery#source-scan-walkthrough",
    minutes: 5,
    outcome:
      "Separate a literal algorithm argument from an unresolved configuration reference.",
  },
  {
    title: "Generate and inspect the evidence in a CBOM",
    href: "/labs/discovery#cbom-inspector",
    minutes: 5,
    outcome: "Match each generated component to its source evidence.",
  },
  {
    title: "Check AI draft claims against the document",
    href: "/labs/ai#draft-evidence-review",
    minutes: 5,
    outcome:
      "Distinguish a verified statement, a hypothesis, and a claim the document contradicts.",
  },
  {
    title: "Review evidence from an untrusted source",
    href: "/labs/ai#untrusted-source-review",
    minutes: 5,
    outcome:
      "Keep the reported observation and leave requests from the source outside the approval decision.",
  },
  {
    title: "Test a proposal and trace its approval",
    href: "/labs/ai#verify-tls-proposal",
    minutes: 10,
    outcome:
      "Run acceptance tests and record an explicit approval for the verified draft.",
  },
] as const;

const paths = [
  {
    id: "beginner-path",
    title: "Beginner learning path",
    description:
      "Start here if hashing, encryption, or signatures are new to you. Use the lab’s sample inputs and work through the lessons in order.",
    steps: beginnerSteps,
  },
  {
    id: "software-engineer-path",
    title: "Software-engineer learning path",
    description:
      "For developers who know the basics and want to reason about implementation boundaries, compatibility, and measurement.",
    steps: engineerSteps,
  },
  {
    id: "security-engineer-path",
    title: "Security-engineer learning path",
    description:
      "For security reviewers who want to turn scoped evidence into a defensible remediation decision.",
    steps: securitySteps,
  },
  {
    id: "enterprise-architect-path",
    title: "Enterprise-architect learning path",
    description:
      "For architects planning a migration across services, partners, and deployment constraints.",
    steps: architectSteps,
  },
  {
    id: "post-quantum-migration-path",
    title: "Post-quantum migration learning path",
    description:
      "For learners who know the basics of public and symmetric keys and want to plan a hybrid transition.",
    steps: migrationSteps,
  },
  {
    id: "ai-discovery-path",
    title: "AI and discovery learning path",
    description:
      "For developers and reviewers who want to verify AI-assisted findings before acting on them.",
    steps: aiDiscoverySteps,
  },
] as const;

const pathSummaries = paths.map((path) => ({
  ...path,
  minutes: path.steps.reduce((total, step) => total + step.minutes, 0),
}));

const bookmarkStore = createPathBookmarkStore({
  getItem: (key) => window.localStorage.getItem(key),
  setItem: (key, value) => window.localStorage.setItem(key, value),
  removeItem: (key) => window.localStorage.removeItem(key),
});

export function LearningPaths() {
  const [bookmarks, setBookmarks] = useState(bookmarkStore.load);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const saved = pathSummaries.filter(({ id }) => bookmarks.includes(id));

  useEffect(() => {
    const refresh = () => setBookmarks(bookmarkStore.load());
    window.addEventListener("pageshow", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("pageshow", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  function save(next: string[]) {
    setBookmarks(next);
    setStorageAvailable(bookmarkStore.save(next));
  }

  return (
    <>
      <section
        className="panel lesson-stack hybrid-refresher-links"
        aria-labelledby="learning-dashboard"
      >
        <h2 id="learning-dashboard">Learning dashboard</h2>
        <p>Bookmarks and guided lesson progress are local to this browser.</p>
        <section aria-labelledby="bookmarked-learning-paths">
          <h3 id="bookmarked-learning-paths">Bookmarked paths</h3>
          {saved.length ? (
            <>
              <p>
                {saved.length} bookmarked · about{" "}
                {saved.reduce((total, path) => total + path.minutes, 0)} minutes
                combined.
              </p>
              <ul>
                {saved.map(({ id, title, minutes }) => (
                  <li key={id}>
                    <a href={`#${id}`}>{title}</a> · {minutes} min
                  </li>
                ))}
              </ul>
              <button className="ghost" onClick={() => save([])}>
                Clear path bookmarks
              </button>
            </>
          ) : (
            <p>Bookmark a path to keep it here.</p>
          )}
          {!storageAvailable && (
            <p role="status">
              Browser storage is unavailable. Bookmark changes may be lost on
              reload.
            </p>
          )}
        </section>
        <LessonProgressSummary />
      </section>
      {pathSummaries.map(({ id, title, description, steps, minutes }) => {
        const bookmarked = bookmarks.includes(id);
        return (
          <section
            key={id}
            className="panel lesson-stack hybrid-refresher-links"
            aria-labelledby={id}
          >
            <h2 id={id}>{title}</h2>
            <p>
              About {minutes} minutes. {description}
            </p>
            <div>
              <button
                className={bookmarked ? "primary" : "ghost"}
                aria-label={`Bookmark path: ${title}`}
                aria-pressed={bookmarked}
                onClick={() => {
                  const current = storageAvailable
                    ? bookmarkStore.load()
                    : bookmarks;
                  save(
                    current.includes(id)
                      ? current.filter((value) => value !== id)
                      : [...current, id],
                  );
                }}
              >
                Bookmark path
              </button>
            </div>
            <ol>
              {steps.map(({ title, href, minutes, outcome }) => (
                <li key={href}>
                  <a href={href}>{title}</a> · {minutes} min
                  <p>{outcome}</p>
                </li>
              ))}
            </ol>
          </section>
        );
      })}
    </>
  );
}
