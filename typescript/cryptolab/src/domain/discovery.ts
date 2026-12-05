export type Severity = "Critical" | "High" | "Medium";

export type Finding = Readonly<{
  id: string;
  title: string;
  service: string;
  severity: Severity;
  algo: string;
  target: string;
  progress: number;
}>;

export function filterFindings(
  findings: readonly Finding[],
  query: string,
): Finding[] {
  const normalized = query.trim().toLocaleLowerCase();
  if (!normalized) return [...findings];
  return findings.filter(({ id, title, service, algo, target }) =>
    [id, title, service, algo, target].some((value) =>
      value.toLocaleLowerCase().includes(normalized),
    ),
  );
}

export function summarizeFindings(findings: readonly Finding[]) {
  return {
    total: findings.length,
    critical: findings.filter((finding) => finding.severity === "Critical")
      .length,
    incomplete: findings.filter((finding) => finding.progress < 100).length,
  } as const;
}
