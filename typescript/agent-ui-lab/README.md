# Agent UI Lab — eight-app portfolio

A self-contained React and TypeScript portfolio covering all eight agent-native applications from the brief:

1. Banking Operations Copilot
2. AI Pull Request Review Workbench
3. Incident Commander
4. AI Solution Designer
5. Customer Onboarding Orchestrator
6. Generative Analytics Studio
7. Collaborative Document Studio
8. Agent Control Tower

Each app is an independently runnable Vite workspace. Shared platform capabilities—working context, agent progress, auditability and approval—live in reusable packages while each product keeps a domain-specific entry point and signature interaction.

## Structure

```text
agent-ui-lab/
├── apps/
│   ├── banking-copilot/
│   ├── pr-review/
│   ├── incident-commander/
│   ├── solution-designer/
│   ├── onboarding/
│   ├── analytics-studio/
│   ├── document-studio/
│   └── agent-control-tower/
├── packages/
│   ├── ui/
│   ├── ai-client/
│   ├── agent-collaboration/
│   ├── ag-ui-contracts/
│   ├── agent-runtime/
│   ├── agent-tools/
│   ├── auth/
│   ├── telemetry/
│   └── mock-services/
└── tooling/
    ├── testing/
    └── configs/
```

## Run it

```bash
npm install
npm run dev
```

This starts Banking Copilot on `http://localhost:4173`. Other apps have dedicated commands:

```bash
npm run dev:review
npm run dev:incident
npm run dev:designer
npm run dev:onboarding
npm run dev:analytics
npm run dev:document
npm run dev:tower
```

Run `npm run build` to type-check the shared platform and build all eight apps.

## Demo paths

- Run the primary agent action in any operational app to reveal its governed approval request.
- Select queue items to update the agent's working context.
- Ask the embedded agent a follow-up and press Enter.
- In Solution Designer, drag components, edit properties, ask the copilot to add a cache, and review the design.

The portfolio deliberately uses deterministic local agent simulations. It remains immediately runnable without API keys while defining clear seams for a TanStack AI runtime, AG-UI event transport and selective CopilotKit shared-state adapters.

## Documentation

- [Documentation index](./docs/README.md)
- [Product brief](./docs/BRIEF.md)
- [Architecture](./docs/ARCHITECTURE.md)
- [Getting started](./docs/GETTING_STARTED.md)
- [Demo guide](./docs/DEMO_GUIDE.md)
- [Platform packages](./docs/PLATFORM_PACKAGES.md)
- [Testing strategy](./docs/TESTING.md)
