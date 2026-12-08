# Approve a verified draft and inspect the audit trail

For developers who have run the [proposal verification exercise](VERIFY-PROPOSED-CHANGES.md). Allow five minutes. You will distinguish test results from approval and trace a simulated application back to the draft and decision.

## Try the approval gate

1. Open **AI Remediation → Verify a proposed change**. Run the tests for Draft A. Approval remains unavailable after the failed retirement check.
2. Select Draft B and run its tests. Passing makes the draft eligible for review. Select **Approve this draft** to record your decision.
3. Switch drafts before applying. The new selection clears the current verification and approval. The earlier decision remains visible in the audit trail.
4. Return to Draft B, verify and approve it again, then select **Apply in simulation**. The trail records selection, verification with pass counts, learner approval, and simulated application in order.

The audit trail lives in the page session and illustrates decision ordering. Real audit records need durable storage, actor identity, and controls that protect the integrity of the record.

## Check your interpretation

- **Why require approval after tests pass?** The tests cover selected requirements. A reviewer owns the decision to proceed and considers additional compatibility, deployment, and recovery evidence.
- **Why clear approval after a selection change or rerun?** The active decision belongs to the verified proposal and its review. The trail preserves older decisions for context.

## Next step

Human review approved December 9, 2026. Continue with the [untrusted-source exercise](REVIEW-UNTRUSTED-SOURCES.md) to review observations alongside requests that lack authorization.
