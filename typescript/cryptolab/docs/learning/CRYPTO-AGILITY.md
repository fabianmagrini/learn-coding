# Practice crypto-agility

For developers and architects who know what a cryptographic provider and key are. Allow about 20 minutes. You can run the exercises in **Crypto-Agility** or reason through the record cases offline.

You will separate provider policy, key lifecycle, and record format, then use compatibility evidence to plan a cutover and recovery.

## Identify what changes

Crypto-agility is the ability to change cryptography while preserving security and ongoing operations. For a service that already has encrypted records and deployed clients, review these decisions independently. [NIST CSWP 39, crypto-agility strategies](https://csrc.nist.gov/pubs/cswp/39/upd1/considerations-for-achieving-crypto-agility/final)

| Change | Questions to ask | CryptoLab exercise |
| --- | --- | --- |
| Provider or algorithm | Which capabilities are mandatory? Does the available provider meet them? | **Select a provider by policy** |
| Active key | Which key protects new records? Which historical keys still need to be available for authorized reads? | **Rotate keys and read versioned records** |
| Record format | Which versions can each reader interpret? Which copies are safe to select? | **Migrate without breaking readers** and **Prevent unsafe record fallback** |

A record’s version tells the reader how to interpret its format. A key identifier selects the relevant key. Rotation can change the key identifier while leaving the format the same. A format migration can change how a record is encoded and validated.

## Practice with synthetic records

1. **Choose a provider.** Compare two policy profiles in **Select a provider by policy**. Check provider availability and both required capabilities before using a preference.
2. **Migrate the format.** In **Migrate without breaking readers**, compare the baseline, dual-reader deployment, and dual-write bridge. Before moving to verified cutover, account for backfilled and verified historical records and retired legacy readers. The fixture assumes each snapshot has intact records.
3. **Check fallback.** In **Prevent unsafe record fallback**, compare an absent v2 copy with a v2 copy whose authentication fails. Use these sample cases offline to predict the result.

| Current v2 copy | Legacy v1 copy | Minimum version | Expected result |
| --- | --- | --- | --- |
| Absent | Authenticated | v1 | Read the permitted legacy copy |
| Authentication failed | Authenticated | v1 | Reject the record |
| Absent | Authenticated | v2 | Reject the record |

The fixture treats the minimum version as trusted state. Real readers must validate and authenticate record metadata according to their format and protocol. [Local read-policy model](../../src/domain/recordReadPolicy.ts)

4. **Rehearse recovery.** In **Recover from a failed format migration**, assume recent records exist only in v2. Pause writes, choose a configuration that can read v2 and meets policy, then check both historical and recent reads before resuming a limited cohort.

## Check your understanding

- **Does selecting a new provider make historical records readable?** Check the record version, historical key availability, and whether the reader/provider combination supports the relevant operations.
- **Why distinguish missing v2 data from failed authentication?** The model permits a legacy read only after authoritative absence and explicit policy permission. Failed authentication requires rejecting the record.
- **Why might restoring the old reader make an incident worse?** A legacy-only reader can strand records written after v2-only writes began. Verify both historical and recent reads during recovery.

## Continue

Reference checked and human review approved December 9, 2026. The [written guide backlog](../LEARNING-BACKLOG.md#m12--written-learning-guides) continues with discovery and CBOMs so you can identify where these changes apply.
