# Shor order-finding demonstration

For learners comfortable with whole-number powers and division remainders. Allow five minutes. The [quantum computing primer](QUANTUM-COMPUTING-PRIMER.md) introduces the difference between quantum operations and measurement. This exercise explains what an order is, how the classical recovery step uses it, and why a trial can produce only trivial divisors.

## Compare two trials

In **Threat Simulator → Small Shor demonstration**, select a base and predict the first positive exponent whose remainder modulo 15 is 1. Reveal the trace and check your prediction. Modulo 15 means taking the remainder after dividing by 15.

The **illustrative** trials use the same target integer, 15, and two fixed bases. Their order and greatest common divisor (GCD) calculations are **derived**.

| Base | Remainders starting at exponent zero | Order | Half-order power modulo 15 | GCDs after subtracting and adding 1 |
| --- | --- | --- | --- | --- |
| 2 | 1, 2, 4, 8, 1 | 4 | 4 | 3 and 5 |
| 14 | 1, 14, 1 | 2 | 14 | 1 and 15 |

In the first trial the half-order power is 4, and 4² − 1 = (4 − 1)(4 + 1) = 15. The GCDs compare 3 and 5 with 15 and recover both factors. In the second trial 14 is congruent to −1 modulo 15. Adding one gives a multiple of 15, and the GCDs return only 1 and 15.

## Check your interpretation

**Does an even order guarantee a factor?** Base 14 has even order 2 and yields only trivial divisors. Base selection affects the outcome.

**Which part would run on a quantum computer?** The original algorithm uses a quantum procedure to find an order. The exercise uses precomputed arithmetic for both small examples. It omits quantum circuit construction, measurement and order recovery, and hardware resource estimates. Its results characterize only the toy trials.

## Reference and next step

Source checked and human review approved December 8, 2026. [Peter Shor, *Polynomial-Time Algorithms for Prime Factorization and Discrete Logarithms on a Quantum Computer*, §5](https://arxiv.org/abs/quant-ph/9508027)

The [next backlog item](../LEARNING-BACKLOG.md#m6--quantum-threat-learning-path) uses Grover’s algorithm to introduce a different quantum task, search.
