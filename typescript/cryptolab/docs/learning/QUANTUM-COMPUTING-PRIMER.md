# Quantum computing primer

For developers familiar with bits and percentages. Allow five minutes. You will compare classical bits with qubits, explain why measuring a qubit produces one outcome, and see how measurement changes interference.

## Concepts

In this ideal one-qubit example, measuring in the computational basis produces a 0 or a 1. Before measurement, the state has an amplitude for each outcome. The probability of an outcome is the squared magnitude of its amplitude. Amplitudes carry phase. In the real-valued example below, signs are enough to show the effect of phase. [IBM Quantum Learning](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information)

A Hadamard applied to state 0 gives equal positive amplitudes for 0 and 1. A Hadamard applied to state 1 gives equal magnitudes with opposite signs. On two consecutive Hadamards starting from 0, the contributions to 0 add and the contributions to 1 cancel.

## Try it

Open **Threat Simulator → Quantum computing primer**. Predict the probability of measuring 1 after each of these circuits. Compare your prediction with the exact, derived outcome.

| Illustrative circuit starting at 0 | Final probability of 0 | Final probability of 1 |
| --- | --- | --- |
| One Hadamard, then measure | 50% | 50% |
| Two Hadamards, then measure | 100% | 0% |
| Two Hadamards with a measurement between them | 50% | 50% |

In the third circuit, the second gate receives either the measured state 0 or the measured state 1. Both give equal final probabilities under a Hadamard. These are ideal probabilities, with no physical noise or hardware resource model.

## Review

**Can one measurement tell you both amplitudes?** It gives one outcome. Repeated preparations and measurements can estimate outcome probabilities. Different states can still give the same probabilities in one measurement basis.

**Does the example measure how much hardware a cryptographic attack needs?** It models one ideal qubit and its measurement statistics. Resource estimates require a specific algorithm, circuit, and hardware assumptions.

## References and next step

- IBM’s course covers amplitudes, computational-basis measurements, and the Hadamard gate. Source checked and human review approved December 8, 2026. [IBM Quantum Learning](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/single-systems/quantum-information)
- Next in the [learning backlog](../LEARNING-BACKLOG.md#m6--quantum-threat-learning-path) is the small Shor demonstration, which will connect quantum interference to a specific computational problem.
