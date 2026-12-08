# Mosca inequality calculator

For developers and migration planners familiar with the [harvest-now-decrypt-later timeline](HARVEST-NOW-DECRYPT-LATER.md). Allow five minutes. You will define the three inputs, calculate a planning margin, and explain what happens when the estimate shifts.

## Set the assumptions

Open **Threat Simulator → Mosca inequality calculator**. Express each quantity in whole years.

- **x** is the confidentiality lifetime for information protected by the current system.
- **y** is the time to complete the migration if work starts now.
- **z** is the hypothetical time until a capability can defeat the current protection.

The model considers data protected just before migration completes, which may still need confidentiality for another **x** years. Mosca identifies a shortfall when **x + y > z**. The calculator also reports the **derived** planning margin as **z − (x + y)**. [Michele Mosca, *Cybersecurity in an era with quantum computers: will we be ready?*](https://eprint.iacr.org/2015/1075)

## Compare three illustrative scenarios

| Confidentiality x | Migration y | Threat horizon z | Planning margin | Reading |
| --- | --- | --- | --- | --- |
| 10 years | 3 years | 8 years | −5 years | Combined time exceeds the horizon |
| 10 years | 3 years | 13 years | 0 years | Combined time meets the horizon exactly |
| 10 years | 3 years | 16 years | 3 years | Time remaining under these assumptions |

Run all three examples. In the third, increase migration lead time from three to six years. Predict what happens to the margin before checking the result.

## Check your interpretation

- **At zero margin, does the strict inequality hold?** No. The combined time equals the horizon. Any delay or earlier horizon would put the scenario into shortfall.
- **Does a positive margin establish a safe deadline?** The arithmetic is conditional on the inputs. Compare plausible earlier horizons and longer migrations, and review recorded traffic separately.
- **Why add the two durations?** The exercise considers data protected with the old system near the end of the migration. Its confidentiality lifetime starts then.

## Next step

Source checked and human review approved December 8, 2026. The [next backlog item](../LEARNING-BACKLOG.md#m6--quantum-threat-learning-path) compares data classes with different confidentiality lifetimes.
