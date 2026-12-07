/** FIPS 203 §8, Table 3 and security category discussion. */
export const mlKemParameters = [
  {
    name: "ML-KEM-512",
    category: 1,
    encapsulationKey: 800,
    decapsulationKey: 1632,
    ciphertext: 768,
    sharedSecret: 32,
  },
  {
    name: "ML-KEM-768",
    category: 3,
    encapsulationKey: 1184,
    decapsulationKey: 2400,
    ciphertext: 1088,
    sharedSecret: 32,
  },
  {
    name: "ML-KEM-1024",
    category: 5,
    encapsulationKey: 1568,
    decapsulationKey: 3168,
    ciphertext: 1568,
    sharedSecret: 32,
  },
] as const;

export function assessKemBudget(budget: number, minimumCategory: number) {
  return mlKemParameters.map((parameters) => {
    const publicBytes = parameters.encapsulationKey + parameters.ciphertext;
    return {
      ...parameters,
      publicBytes,
      fitsBudget: publicBytes <= budget,
      meetsCategory: parameters.category >= minimumCategory,
    };
  });
}
