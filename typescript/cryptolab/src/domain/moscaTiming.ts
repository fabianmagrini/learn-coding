export function compareMoscaTiming(
  confidentialityYears: number,
  migrationYears: number,
  horizonYears: number,
) {
  const years = [confidentialityYears, migrationYears, horizonYears];
  if (!years.every((value) => Number.isSafeInteger(value) && value >= 0)) {
    return undefined;
  }

  const requiredYears = confidentialityYears + migrationYears;
  if (!Number.isSafeInteger(requiredYears)) return undefined;

  return { requiredYears, marginYears: horizonYears - requiredYears };
}
