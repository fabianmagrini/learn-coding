# Harvest now, decrypt later

For developers and security planners familiar with [key-establishment exposure](QUANTUM-CRYPTOGRAPHIC-IMPACT.md). Allow five minutes. You will compare a captured session’s confidentiality lifetime with a hypothetical decryption date and distinguish past exposure from the protection of new sessions.

## Read the timeline

An observer may save encrypted traffic for later analysis. If a future technique recovers a session key while the contents still require confidentiality, past recordings can remain sensitive after the service migrates. [NIST’s explanation of harvest now, decrypt later](https://www.nist.gov/cybersecurity-and-privacy/what-post-quantum-cryptography)

Open **Threat Simulator → Harvest now, decrypt later**. The **hypothetical** exercise follows one vulnerable session recorded in year 0. In year 3, the service switches new sessions to upgraded protection. Assume the observer retained the earlier copy and the modeled future capability can recover its key. All years are relative to capture and are sample assumptions.

1. Set confidentiality to 12 years and capability to year 8. The **derived** result is four remaining years of confidentiality.
2. Keep capability in year 8 and shorten confidentiality to eight years. At this boundary, the requirement has ended under the exercise’s convention.
3. Move capability to year 14. Compare the event order. A zero overlap describes this modeled requirement. It supplies no verdict about other data or session risks.

## Check your interpretation

**Why can a service migrate in year 3 and still have an exposed recording in year 8?** Migration changes future sessions. The stored copy contains the earlier exchange and retains the protection it originally had.

**Is the result a prediction of when quantum decryption becomes possible?** The scenario takes that date as an assumption. Explore different dates and compare outcomes under each one.

## Next step

Source checked and human review approved December 8, 2026. The [next backlog item](../LEARNING-BACKLOG.md#m6--quantum-threat-learning-path) adds migration lead time to the planning question.
