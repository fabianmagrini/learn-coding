# Run and inspect an ML-KEM-768 exchange

For learners who know what public keys, private keys, and shared secrets are. Allow 35 minutes for the guided lesson, or about 10 minutes to work through the evidence below offline. Start with the [post-quantum primer](POST-QUANTUM-PRIMER.md) if key establishment is new to you.

You will trace the exchange, identify what the API returns, and explain how to interpret a modified-ciphertext result.

## Trace what each party holds

| Step | What happens | What crosses the channel |
| --- | --- | --- |
| Key generation | Alice creates a public encapsulation key and a protected decapsulation key. | Alice can publish the encapsulation key. |
| Encapsulation | Bob uses the encapsulation key to produce a ciphertext and shared key material. | Bob sends the ciphertext. |
| Decapsulation | Alice uses her decapsulation key and the ciphertext to obtain matching shared material in a valid exchange. | The shared-secret bytes stay with the parties. |

For an explanation of the underlying mathematical assumptions and migration implications, see the [ML-KEM reference guide](ML-KEM-768.md). [NIST FIPS 203](https://csrc.nist.gov/pubs/fips/203/final)

## Run through CryptoLab

1. Start the application and API using the [local setup instructions](../../README.md#run-locally). Open **Post-Quantum → ML-KEM-768: establish a shared secret**.
2. In **Predict**, choose which artifact Bob can send publicly. In **Run**, select **Generate keys** and use **Next step** to trace the exchange. These controls advance the conceptual animation.
3. In the same section, select **Run real ML-KEM-768** for a server-side execution. If it reports that the provider is unavailable, check that the local API is running.
4. Open **Inspect**. Confirm the provider, elapsed duration, the redacted shared secret, and the **Shared secrets match** assertion. Before a real run, Inspect shows a standard-defined preview without a measured duration.
5. In **Challenge**, select **Modify the ciphertext** and **Run safe challenge**. This separate exercise uses synthetic artifacts. Compare its explanation with the real run’s assertion that modifying the ciphertext yields different key material.
6. In **Check**, answer the knowledge questions. **Continue** offers a progress export and links to the hybrid material. Progress and public experiment history are separate records.

## Read the evidence offline

The size column is **standard-defined**, from FIPS 203 Table 3. CryptoLab measures artifact lengths in a run and reports an elapsed time for that provider and environment. [FIPS 203, Table 3](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf#page=48) · [Experiment runtime](../EXPERIMENT-RUNTIME.md)

| Inspector field | Size | What the record shows |
| --- | --- | --- |
| Public key | 1,184 bytes | A truncated preview of the public encapsulation key and its full length |
| Ciphertext | 1,088 bytes | A truncated preview of the public encapsulation artifact and its full length |
| Shared secret | 32 bytes | Redacted value, length, and a separate equality assertion |
| Key handle | Opaque | Temporary identifier for material held by the provider |

A correctly sized modified ciphertext can yield pseudorandom key material through implicit rejection. Receiving output by itself supplies no confirmation that the peers share usable keys. The surrounding protocol needs an authenticated exchange and a way to detect failure, such as an appropriate key confirmation or authenticated decryption check. [FIPS 203, §6.3](https://csrc.nist.gov/pubs/fips/203/final) · [NIST KEM recommendations](https://csrc.nist.gov/pubs/sp/800/227/final)

## Check your understanding

- **What verifies that the valid run agreed on shared material?** The server-side equality assertion reports the comparison. The browser sees that result and a redacted artifact record.
- **Where does Alice’s identity come from?** The surrounding protocol must authenticate Alice’s key or identity. The KEM step establishes shared material.
- **What can you conclude from one measured duration?** It describes one execution with the reported provider and conditions. Repeat measurements in the environment you want to assess.

## Continue

References checked and human review approved December 9, 2026. Continue with the [post-quantum migration path](POST-QUANTUM-MIGRATION-PATH.md) to place ML-KEM inside a hybrid protocol and evaluate rollout and recovery decisions.
