# Inspect certificate and TLS evidence

For developers familiar with the [cryptographic asset taxonomy](CRYPTOGRAPHIC-ASSET-TAXONOMY.md). Allow five minutes. You will distinguish a policy statement from a negotiated protocol and separate the subject public key from the issuer signature on a leaf certificate.

## Compare the observations

Open **Discovery & CBOM → Inspect certificate and TLS evidence**. Select each endpoint and compare the intended policy with the version in the **illustrative** observation. Every hostname, timestamp, and certificate field comes from a [synthetic offline fixture](../../fixtures/learning/tls-observations.json).

| Endpoint | Intended policy | Observation | Derived finding |
| --- | --- | --- | --- |
| `portal.example.test` | TLS 1.3 | Negotiated TLS 1.3 | Observed version allowed |
| `partner.example.test` | TLS 1.3 | Negotiated TLS 1.2 | Observed version outside policy |
| `archive.example.test` | TLS 1.3 | No handshake evidence available | Policy result unavailable |

A negotiated version and cipher suite describe the sampled handshake. The certificate record describes the presented leaf. Its subject public key identifies the certified key and its issuer signature algorithm identifies how the certificate was signed. [RFC 8446, ServerHello](https://www.rfc-editor.org/rfc/rfc8446.html#section-4.1.3) · [RFC 5280, Certificate Fields](https://www.rfc-editor.org/rfc/rfc5280.html#section-4.1)

## Check your interpretation

- **Can a certificate have an RSA subject key and an ECDSA issuer signature?** Yes. The certificate contains the subject’s key, while the issuer signs the certificate with its own key.
- **Does a matching observation tell you every supported version?** It describes one captured handshake. Evaluate additional client offers or deployment configurations to understand the full policy behavior.
- **Does missing evidence count as a policy failure?** The exercise reports an unavailable result. Collect another authorized observation and record the collection conditions.

This walkthrough compares evidence with policy. Certificate trust, hostname verification, and revocation require their own evidence.

## Next step

References checked and human review approved December 8, 2026. Continue with [transitive cryptographic dependencies](TRANSITIVE-CRYPTOGRAPHIC-DEPENDENCIES.md) to find providers brought in by other packages.
