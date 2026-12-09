# Threat-model a cryptographic migration

For developers, security engineers, and reviewers familiar with [crypto-agility](CRYPTO-AGILITY.md). Allow 20 minutes. You can work through the synthetic scenario offline and use the named lab exercises to check your reasoning.

You will identify assets and trust boundaries, state what an adversary could do, and define a control and a verification check for each concern.

## Scope the system

A fictional exporter sends encrypted reports to an archive gateway through an untrusted network. The client must authenticate the gateway. The reports require confidentiality for 12 years. The service migrates key establishment in year 3, and its risk team uses a hypothetical decryption horizon of year 8. Application authorization and stored-record protection need their own review.

```mermaid
flowchart LR
    Exporter["Report exporter"] --> Network["Untrusted network"]
    Network --> Gateway["Archive gateway"]
    Gateway --> Archive["Report archive"]
```

The exporter and gateway exchange TLS handshake messages across the network boundary. The gateway receives a report after the handshake and passes it to archive storage. Protect report contents and session keys, and establish which gateway identity the exporter can trust. Record who controls the trust configuration and what data crosses into storage. [OWASP threat modelling overview](https://owasp.org/www-community/Threat_Modeling)

## Connect a threat to a check

The following threats and controls concern the fictional transfer. The labs expose synthetic evidence and policy decisions.

| Threat or failure | Control to consider | Evidence or lab check |
| --- | --- | --- |
| The exporter reaches an endpoint with an unexpected identity. | Validate the certificate and the expected service identity. | In **Hybrid Crypto → Authenticate the peer**, compare a valid handshake with an identity mismatch. |
| The connection negotiates a group that policy forbids. | Require successful transcript verification and enforce the selected negotiation policy. | In **Hybrid Crypto → Decide whether to allow fallback**, compare an authenticated classical result under both policies. |
| A copy of pre-migration encrypted traffic survives until a hypothetical capability arrives. | Prioritize migration using data lifetime and lead time. Track historical exposure separately from protection of new sessions. | In **Threat Simulator → Harvest now, decrypt later**, set 12 years of confidentiality and capability at year 8. Four years of the modeled requirement remain. |

The TLS checks refer to certificate-based server authentication and transcript integrity. The recorded-traffic case depends on the selected dates and assumes the future capability can defeat the earlier key establishment. [RFC 8446, authentication messages](https://www.rfc-editor.org/rfc/rfc8446.html#section-4.4) · [NIST, harvest now, decrypt later](https://www.nist.gov/cybersecurity-and-privacy/what-post-quantum-cryptography)

## Record a decision

Choose one row and write the asset, trust boundary, assumed capability, control owner, and the result that would satisfy your check. Include the evidence source and the conditions under which you would revisit the decision. A rollout decision should cite evidence from the affected deployment.

## Check your understanding

- **What does an authenticated classical connection establish under a hybrid-required policy?** Authentication can succeed while the group violates policy. Apply both checks.
- **What does the year-3 migration change in the timeline?** It improves protection for new sessions under the hypothetical plan. The prior recording retains its original protection.
- **When should this model be revisited?** Revisit it when a supplier, protocol, trust boundary, data lifetime, or threat assumption changes.

## Continue

References checked and human review approved December 9, 2026. The [next written guide](../LEARNING-BACKLOG.md#m12--written-learning-guides) applies the same evidence discipline to AI-assisted remediation.
