export function compactTokenBudget(
  header: number,
  claims: number,
  signature: number,
  fieldLimit: number,
) {
  const encoded = (bytes: number) => Math.ceil((bytes * 4) / 3);
  const token = encoded(header) + encoded(claims) + encoded(signature) + 2;
  const authorizationValue = "Bearer ".length + token;
  return { token, authorizationValue, fits: authorizationValue <= fieldLimit };
}
