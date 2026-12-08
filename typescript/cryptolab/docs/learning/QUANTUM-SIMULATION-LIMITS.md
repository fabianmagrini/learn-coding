# What this simulation does not prove

For learners who have tried the toy algorithms or the planning exercises. Allow five minutes. Practice writing a conclusion that names its evidence and deciding what to verify before making a broader claim.

## Match the conclusion to the evidence

Open **Threat Simulator → What this simulation does not prove**. Choose an example, select the conclusion supported by the observation, and read the feedback. Use this table to review the other exercises.

| Exercise | What the result establishes | Evidence a broader claim would need |
| --- | --- | --- |
| [One-qubit primer](QUANTUM-COMPUTING-PRIMER.md) | Exact probabilities for ideal gates in the selected circuit | Hardware measurements with circuit details, repeated trials, and noise information |
| [Toy Shor trace](SHOR-ORDER-FINDING.md) | Classical factor recovery from the supplied toy order for 15 | Relevant-size circuit and hardware or resource evidence for a claim about production RSA |
| [Toy Grover search](GROVER-SEARCH.md) | Ideal probabilities for four entries and one marked item | A key-checking oracle and resource estimates for the actual search space |
| [Recorded traffic timeline](HARVEST-NOW-DECRYPT-LATER.md) | Whether the scenario’s capability arrives during the confidentiality window | Evidence about recorded traffic, its protection, and plausible attack capability |
| [Mosca calculator](MOSCA-INEQUALITY.md) and [data-lifetime exercise](DATA-LIFETIME-RISK.md) | Conditional margins and priorities for the selected assumptions | A real inventory, validated lead times and lifetimes, and sensitivity to earlier threat horizons |

The source papers and standards references are linked from each exercise guide. The browser modules distinguish **illustrative** inputs, **derived** results, and **hypothetical** scenarios.

## Review

**What can you report after the Grover exercise?** “One iteration gives a 100% success probability in this ideal four-entry search with one marked item.” For a runtime claim about a real key space, first identify the cost of the key-checking circuit, the search size, and the hardware assumptions.

**A plan has a two-year margin. What would you check next?** Check which systems and records the calculation covers, validate the migration estimate, and recompute using an earlier horizon. The margin changes if the assumptions change.

## Next step

Human review approved December 8, 2026. The [next backlog item](../LEARNING-BACKLOG.md#m6--quantum-threat-learning-path) applies evidence triage to an unexpected algorithm advisory.
