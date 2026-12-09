# ADR 0005: Accessibility baseline

- **Status:** Accepted
- **Date:** 2026-12-06

## Context

Interactive diagrams, predictions, artifact inspectors, and assessments can exclude keyboard and assistive-technology users if accessibility is deferred.

## Decision

Learning interactions are keyboard operable, screen-reader labelled, understandable without color, responsive, and compatible with reduced motion. Diagrams provide synchronized textual equivalents. Hover information is also available through focus or activation. Knowledge checks explain all answers. Accessibility is part of each backlog item's acceptance criteria and browser journey.

In-context glossary definitions use a non-modal HTML popover with a named dialog, a keyboard-operable trigger, and an explicit close control. Opening focuses the close control. Escape and explicit dismissal restore focus to the invoking term.

Links to in-app sections move focus to the destination as well as scrolling to it. For a collapsible lesson, focus lands on its summary control.

## Alternatives

- A later accessibility remediation milestone: creates expensive structural debt.
- Automated checks alone: cannot validate comprehension, focus flow, or textual equivalence.

## Consequences

Components must be designed with semantic structure from the start. Automated checks supplement, but do not replace, keyboard and screen-reader-oriented review.

## Revisit when

The project adopts a more explicit conformance target or user research identifies additional needs; never to weaken the baseline.
