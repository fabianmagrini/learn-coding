# Grover search demonstration

For learners who have completed the [quantum computing primer](QUANTUM-COMPUTING-PRIMER.md). Allow five minutes. You will distinguish an amplitude from its measurement probability and explain why applying extra search iterations can reduce the chance of a match.

## Try it

Open **Threat Simulator → Small Grover demonstration**. This **illustrative** example has four entries and one known mark, 11. Predict the success probabilities after zero, one, and two iterations. Select each iteration count to check your prediction against the **derived** probability.

The initial amplitudes are all 0.5, giving each entry a 25% probability. An oracle flips the sign for the marked entry. Next, reflecting each amplitude about the mean replaces its value with twice the mean minus the original value. The probability is the square of each resulting amplitude.

| Iterations | Amplitudes for 00, 01, 10, 11 | Probability of measuring 11 |
| --- | --- | --- |
| 0 | 0.5, 0.5, 0.5, 0.5 | 25% |
| 1 | 0, 0, 0, 1 | 100% |
| 2 | −0.5, −0.5, −0.5, 0.5 | 25% |

For the first iteration, the oracle produces amplitudes 0.5, 0.5, 0.5, and −0.5. Their mean is 0.25. Reflection sends each unmarked amplitude to 0 and the marked one to 1.

## Check your interpretation

- **Does flipping a sign alone change what you measure?** Squaring removes the sign, so the immediate probabilities stay the same. The reflection uses the signed amplitudes and changes the probabilities.
- **Do more iterations always help?** The first iteration reaches the peak in this example. The next moves away from it and makes the other entries possible again.
- **Does one iteration mean one operation on real hardware?** The toy iteration represents both an oracle call and a reflection. A physical implementation would need circuits for those steps and would face execution overhead and noise.

## Reference and next step

Source checked and human review approved December 8, 2026. [Lov K. Grover, *A fast quantum mechanical algorithm for database search*](https://arxiv.org/abs/quant-ph/9605043)

Continue with the [symmetric and asymmetric impact exercise](QUANTUM-CRYPTOGRAPHIC-IMPACT.md) to apply the search model to a synthetic service.
