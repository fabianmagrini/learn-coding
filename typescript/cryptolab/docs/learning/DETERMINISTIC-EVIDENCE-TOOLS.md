# Rerun a deterministic evidence tool

For developers and reviewers who have finished the [AI draft exercise](VERIFY-AI-DRAFT-CLAIMS.md). Allow five minutes. You will rerun a read-only lookup, inspect its inputs and outputs, and explain what a repeated result establishes.

## Run the lookup

Open **AI Remediation → Rerun a deterministic evidence tool**. The lookup reads the same synthetic inventory used by the [CBOM inspector](GENERATE-AND-INSPECT-CBOM.md). Its only input is a component reference. It uses no model or remote service.

1. Select `protocol-portal-tls`. Run the component lookup and confirm that the request and the returned record cite that reference.
2. Run it again. The browser compares the two serialized responses byte for byte. The input and snapshot both stayed the same.
3. Change the reference to `material-record-key`. The new successful response contains the fictional component’s key metadata.
4. Select `protocol-unlisted` and run twice. Both responses report `not-found` for the fixed snapshot.

The tool validates the reference before looking it up. Results use a status field so a caller can distinguish `found`, `not-found`, and `invalid-input`. For replay, retain the operation, request, inventory snapshot, and output together.

## Check your interpretation

- **Why did the response repeat?** The lookup used the same input and data, followed the same rule, and used no timestamp or random value in the response.
- **What does `not-found` establish?** That the requested reference is absent from this snapshot. A different inventory can give a different result.
- **What can you cite from a successful lookup?** Cite the component reference and the field returned. Match any broader claim against evidence collected for that scope.

## Next step

Human review approved December 8, 2026. Continue with the [weakened-cipher investigation](WEAKENED-CIPHER-INVESTIGATION.md) to use a deterministic check when reviewing a remediation proposal.
