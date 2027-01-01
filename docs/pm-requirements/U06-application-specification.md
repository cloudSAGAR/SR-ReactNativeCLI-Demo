# U06 — Application specification

Version 0.1 · Draft for review · 2027-01-01

## Objective and audience

Help an experienced Android developer practice AI-assisted React Native engineering and present evidence to Mahesh Joya. The existing tutorial remains usable on iOS and Android.

## Existing behavior

The app has Basic, Search, Advance and SagarRN tabs. App.tsx controls the selected tab. Search filters a static list by name, category and color. Advance contains UI, input and animation demonstrations. SagarRN is a placeholder.

## Proposed behavior

1. Add an AI Training bottom tab and make it the initial tab.
2. Show a vertically scrollable feed of U01–U15 in order.
3. Each entry shows its title, objective, short learning notes, an exercise, example or actual output clearly labeled, evidence and status.
4. Expand and collapse entries independently. Preserve access to all existing tabs.
5. Use shared version-controlled learning records for the mobile feed and web dashboard.
6. Display pending approvals and missing evidence honestly. Do not treat reading a card as completing an exercise.
7. The web dashboard presents the same records with evidence links and local personal notes.

## Scope and constraints

No live LLM calls are required for the training feed. No new navigation library is required. Support accessible labels and scrollable content on small screens. Keep mobile dependencies separate from web tooling. Any future live AI integration needs its own approved specification.

## Acceptance criteria

- On launch, AI Training is selected and U01–U15 appear in order.
- Each card expands to readable learning content and its current evidence status.
- Existing tabs remain accessible and retain their current behavior.
- Automated tests cover initial selection, expansion and tab switching.
- An iPhone simulator demonstration verifies navigation and scrolling.
- The dashboard and app use the same versioned assignment descriptions.

## Approval record

Pending Mahesh Joya or an authorized reviewer. Initial architecture approval was received from the project owner. Specification approval remains unrecorded.

## Version history

- 0.1 — Initial draft for review.
