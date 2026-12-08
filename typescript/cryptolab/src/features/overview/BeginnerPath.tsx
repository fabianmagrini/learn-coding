import { aesGcmLesson } from "../../learning/aesGcmLesson";
import { ecdsaLesson } from "../../learning/ecdsaLesson";
import { mlKemLesson } from "../../learning/mlKemLesson";
import { sha256Lesson } from "../../learning/sha256Lesson";

const steps = [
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

export function BeginnerPath() {
  return (
    <section
      className="panel lesson-stack hybrid-refresher-links"
      aria-labelledby="beginner-path"
    >
      <h2 id="beginner-path">Beginner learning path</h2>
      <p>
        About {steps.reduce((total, step) => total + step.minutes, 0)} minutes.
        Start here if hashing, encryption, or signatures are new to you. Use the
        lab’s sample inputs and work through the lessons in order.
      </p>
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
}
