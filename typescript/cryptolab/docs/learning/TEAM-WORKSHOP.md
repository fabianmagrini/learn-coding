# Facilitate a CryptoLab team workshop

Allow 60 minutes for up to 40 engineers. Use eight groups of five and mix experience levels where possible. The session starts with a shared observation and ends with each group defending a migration decision using fictional evidence.

## Prepare

- Follow the [local setup instructions](../../README.md#run-locally). Ask one driver per group to open [CryptoLab](http://localhost:5173/) before the session and verify that the [API health check](http://localhost:5173/api/health) returns `{"status":"ok"}`. If Vite prints a different port, use that port for the workshop links. If installs take too long, share a working browser within each group.
- Open [SHA-256 foundations](http://localhost:5173/labs/classical#sha-256-lesson) and [Second Crypto Storm](http://localhost:5173/labs/agility#crypto-storm) in advance. Check that you can run the comparison and reach the team challenge after the four guided decisions.
- Ask each group to choose a driver, evidence reader, compatibility reviewer, recovery reviewer, and reporter. Invite participants to take a role they want to practice.
- Pilot with six to eight engineers across levels before the full session. Note time to the first completed experiment, where people ask for help, and whether groups can name evidence that would change their decision. Adjust the pacing and prompts based on those observations.

## Run the session

| Time | Activity | What groups produce |
| --- | --- | --- |
| 10 min | On Overview choose **Try your first experiment**. Predict what changes between `abc` and `abd`, run the SHA-256 comparison, then inspect the result. | One observation and one sentence explaining what the observation supports. |
| 30 min | Complete the four guided **Second Crypto Storm** decisions together. Read the new pilot evidence, then agree on a proposed action, supporting evidence, and a revisit condition with an owner. | One team decision. Download it before leaving or resetting the exercise, or record it in your group notes. |
| 20 min | Give each group one minute to share its decision and one open question. Use the remaining time to compare decisions and debrief. | One follow-up check or change each group would make to its plan. |

Give groups different lenses while they work on the same case. Assign two groups each to inventory scope, compatibility, recovery, and rollout monitoring. Invite newer learners to identify a relevant observation and distinguish it from an inference. Ask experienced reviewers to propose a measurable gate, explain who owns it, and describe the trade-off if it is too strict or too loose.

## Debrief

1. Which observation most influenced your decision, and what did it leave uncertain?
2. Why might two groups reasonably choose different actions given the same evidence?
3. What new observation would make you change course, who would collect it, and when would you review it?

## Run it without the app

Use the [offline SHA-256 worked example](START-HERE.md#try-a-first-result). For the team case, read this fictional brief aloud. An advisory affects the replacement agreement algorithm used by two services. The team selected a policy-compliant replacement, restored the approved historical reader, verified new connections and historical reads, and began a limited pilot with an approved recovery configuration. During the pilot, tested clients connect successfully, two historical reads time out before succeeding on retry, and a partner outside the pilot has yet to finish compatibility testing. The cause of the timeouts remains unknown.

Ask groups to choose whether to continue at the current scope, pause new traffic while investigating, or use the approved recovery configuration. Record the decision, supporting evidence, and a revisit condition with an owner on paper or in group notes. Use the same debrief questions.
