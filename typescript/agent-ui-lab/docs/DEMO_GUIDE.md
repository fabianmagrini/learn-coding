# Demo guide

## Presenter setup

1. Run `npm install` once from the monorepo root.
2. Start the application required for the segment.
3. Use a desktop viewport of at least 1280 × 720.
4. Reset the page between presentations to return to deterministic initial state.

The demos do not require credentials or network access.

## 1. Banking Operations Copilot

```bash
npm run dev:banking
```

**Story:** A banker needs to resolve a probable duplicate airline charge.

1. Select the duplicate-charge case and review the account context.
2. Point out the agent's evidence: two matching charges and a 99% duplicate match.
3. Choose **Propose resolution**.
4. Explain that the agent stops before the consequential write.
5. Approve the provisional credit.

**Architectural point:** context-aware investigation is separate from authorized action, and approval is part of the run lifecycle.

## 2. AI Pull Request Review Workbench

```bash
npm run dev:review
```

**Story:** A payment retry change introduces a duplicate-submission risk.

1. Compare the highlighted code paths.
2. Select changed files to alter the review context.
3. Choose **Generate review**.
4. Approve or reject the proposed review comment.

**Architectural point:** the model produces structured findings and tests through typed tools; the engineer controls publication.

## 3. Incident Commander

```bash
npm run dev:incident
```

**Story:** Multiple specialist agents investigate a SEV-1 latency incident.

1. Show the active telemetry, database and change-investigation threads.
2. Explain the shared leading hypothesis and confidence.
3. Choose **Prepare recovery**.
4. Review the proposed pool increase and pod drain before approval.

**Architectural point:** long-running specialist work converges into one shared incident state and one governed recovery decision.

## 4. AI Solution Designer

```bash
npm run dev:designer
```

**Story:** A team designs a customer-onboarding platform collaboratively with an agent.

1. Drag a component to demonstrate editable generated UI.
2. Select a node and change its technology.
3. Ask the copilot to `Add a cache for customer sessions`.
4. Open **Review**, inspect findings and approve the design.

**Architectural point:** the diagram is shared working state. User deltas remain meaningful to the agent after initial generation.

## 5. Customer Onboarding Orchestrator

```bash
npm run dev:onboarding
```

**Story:** A durable onboarding workflow pauses when beneficial-owner evidence conflicts with registry data.

1. Select Aster & Co and inspect the paused stage.
2. Choose **Open intervention**.
3. Review the highlighted inconsistency.
4. Approve resumption only after the human decision.

**Architectural point:** exception handling and human intervention are resumable workflow states, not out-of-band support tasks.

## 6. Generative Analytics Studio

```bash
npm run dev:analytics
```

**Story:** An analyst asks what drove quarterly revenue growth.

1. Inspect the generated regional chart.
2. Select saved analyses to change context.
3. Choose **Build analysis**.
4. Explain that the chart is composed from approved components rather than arbitrary model-generated code.

**Architectural point:** typed structured output controls generative UI and keeps the rendering surface safe and testable.

## 7. Collaborative Document Studio

```bash
npm run dev:document
```

**Story:** An agent proposes a more outcome-focused executive summary.

1. Review the highlighted proposed language.
2. Choose **Suggest revision**.
3. Accept or reject the change.

**Architectural point:** agent edits are suggestions until accepted; the authoritative document is not mutated silently.

## 8. Agent Control Tower

```bash
npm run dev:tower
```

**Story:** An operator inspects a banking-agent run paused at an approval request.

1. Select a live execution.
2. Read the normalized event timeline.
3. Choose **Inspect trace**.
4. Approve or reject the tool call from the governance surface.

**Architectural point:** traces correlate agent lifecycle, tool calls, approvals and state deltas so a run can be reconstructed.

## Suggested portfolio narrative

Present the apps as a progression:

1. Analytics establishes typed agent output and controlled rendering.
2. Solution Designer adds bidirectional shared state.
3. Banking adds business policy, authorization and consequential approvals.
4. Control Tower makes the common runtime observable.
5. The remaining apps demonstrate that the same platform patterns transfer to engineering, operations, workflows and documents.
