import {
  Activity,
  Atom,
  Boxes,
  Braces,
  Gauge,
  GitBranch,
  KeyRound,
  Radar,
  type LucideIcon,
} from "lucide-react";
import type { Finding } from "./domain/discovery";

export type Lab = {
  id: string;
  number: string;
  name: string;
  kicker: string;
  icon: LucideIcon;
};

export const labs: Lab[] = [
  {
    id: "overview",
    number: "00",
    name: "Command Center",
    kicker: "Estate overview",
    icon: Radar,
  },
  {
    id: "classical",
    number: "01",
    name: "Classical Crypto",
    kicker: "Foundations",
    icon: KeyRound,
  },
  {
    id: "pqc",
    number: "02",
    name: "Post-Quantum",
    kicker: "Quantum resistance",
    icon: Atom,
  },
  {
    id: "hybrid",
    number: "03",
    name: "Hybrid Crypto",
    kicker: "Transition patterns",
    icon: GitBranch,
  },
  {
    id: "threat",
    number: "04",
    name: "Threat Simulator",
    kicker: "Quantum impact",
    icon: Activity,
  },
  {
    id: "benchmark",
    number: "05",
    name: "Benchmarking",
    kicker: "Engineering trade-offs",
    icon: Gauge,
  },
  {
    id: "agility",
    number: "06",
    name: "Crypto-Agility",
    kicker: "Policy & lifecycle",
    icon: Braces,
  },
  {
    id: "discovery",
    number: "07",
    name: "Discovery & CBOM",
    kicker: "Know your estate",
    icon: Boxes,
  },
  {
    id: "ai",
    number: "08",
    name: "AI Remediation",
    kicker: "Governed assistance",
    icon: Atom,
  },
];

export const signatureData = [
  { name: "Ed25519", bytes: 64, family: "Classical" },
  { name: "RSA-2048", bytes: 256, family: "Classical" },
  { name: "ML-DSA-44", bytes: 2420, family: "PQC" },
  { name: "ML-DSA-65", bytes: 3309, family: "PQC" },
  { name: "ML-DSA-87", bytes: 4627, family: "PQC" },
  { name: "SLH-DSA-128s", bytes: 7856, family: "PQC" },
];

export const findings: readonly Finding[] = [
  {
    id: "CRY-014",
    title: "RSA-2048 signing key",
    service: "Payment Gateway",
    severity: "High",
    algo: "RSA",
    target: "ML-DSA-65",
    progress: 18,
  },
  {
    id: "CRY-021",
    title: "SHA-1 certificate chain",
    service: "Document Archive",
    severity: "Critical",
    algo: "SHA-1",
    target: "SHA-256",
    progress: 8,
  },
  {
    id: "CRY-032",
    title: "Static TLS cipher suite",
    service: "Identity Service",
    severity: "Medium",
    algo: "ECDHE",
    target: "Hybrid KEM",
    progress: 64,
  },
  {
    id: "CRY-045",
    title: "HS256 shared JWT secret",
    service: "Customer API",
    severity: "High",
    algo: "HS256",
    target: "ML-DSA-65",
    progress: 32,
  },
];
