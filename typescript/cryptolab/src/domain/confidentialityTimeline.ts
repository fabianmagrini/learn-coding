export function recordedTrafficTimeline(
  confidentialForYears: number,
  capabilityYear: number,
) {
  const events = [
    { id: "capture", year: 0, label: "Vulnerable session recorded" },
    {
      id: "migration",
      year: 3,
      label: "New sessions switch to upgraded protection",
    },
    {
      id: "expiry",
      year: confidentialForYears,
      label: "Confidentiality requirement ends",
    },
    {
      id: "capability",
      year: capabilityYear,
      label: "Hypothetical decryption capability arrives",
    },
  ].sort((left, right) => left.year - right.year);

  return {
    events,
    yearsStillSensitive: Math.max(0, confidentialForYears - capabilityYear),
  };
}
