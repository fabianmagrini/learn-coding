export function compareObservedTlsVersion(
  observedVersion: string | null,
  allowedVersions: readonly string[],
) {
  if (observedVersion === null) return "unobserved";
  return allowedVersions.includes(observedVersion)
    ? "allowed"
    : "outside-policy";
}
